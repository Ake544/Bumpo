"""ARQ background jobs.

Outbox poller and embedding jobs are fully implemented; the rest are stubs with
TODO docstrings describing intended behavior.
"""

import json
import logging
from datetime import UTC, datetime, timedelta
from typing import Any, cast
from uuid import UUID

import redis.asyncio as redis  # type: ignore[import-untyped]
from sqlalchemy import text, update

from app.core.config import settings
from app.core.db import async_session
from app.modules.pods.models import Pod

logger = logging.getLogger('worker')


async def process_outbox(ctx: Any) -> None:
    """Poll the outbox_events table and dispatch events.

    Fully implemented. Reads unprocessed outbox rows ordered by created_at, and
    for each row dispatches based on event type:
      - embedding.*  -> enqueue embed_profile / embed_pod
      - notification.* -> enqueue send_notification
      - pod.published -> enqueue warm_og_card
      - chat.*        -> publish to Redis "realtime:events" for WS fan-out
    Marks the row processed (or failed with error text).
    """
    async with async_session() as session:
        result = await session.execute(
            text(
                'SELECT id, event_type, payload FROM outbox_events '
                'WHERE processed_at IS NULL ORDER BY created_at LIMIT 50'
            )
        )
        rows = result.fetchall()
        for row in rows:
            event_id, event_type, payload = row
            try:
                await _dispatch(event_type, payload)
            except Exception as exc:
                logger.exception('outbox event failed', extra={'event_id': str(event_id)})
                await session.execute(
                    text(
                        'UPDATE outbox_events SET processed_at = now(), error = :e WHERE id = :id'
                    ),
                    {'e': str(exc), 'id': event_id},
                )
            else:
                await session.execute(
                    text('UPDATE outbox_events SET processed_at = now() WHERE id = :id'),
                    {'id': event_id},
                )
        await session.commit()


async def _dispatch(event_type: str, payload: str) -> None:
    data: dict[str, Any] = json.loads(payload) if isinstance(payload, str) else payload
    if event_type.startswith('embedding.'):
        if event_type == 'embedding.profile':
            await embed_profile(None, profile_id=data['profile_id'])
        elif event_type == 'embedding.pod':
            await embed_pod(None, pod_id=data['pod_id'])
    elif event_type.startswith('notification.'):
        await send_notification(None, **data)
    elif event_type == 'pod.published':
        await warm_og_card(None, pod_id=data['pod_id'])
    elif event_type.startswith('chat.'):
        r = await _redis()
        await r.publish('realtime:events', json.dumps({'type': event_type, **data}))
    else:
        logger.warning('unknown outbox event type', extra={'event_type': event_type})


async def embed_profile(ctx: Any, profile_id: str) -> None:
    """Fully implemented: build canonical text for a profile, embed, store vector."""
    from app.modules.profiles.service import Service as ProfileService  # noqa: PLC0415

    async with async_session() as session:
        svc = ProfileService()
        await svc.embed_profile(session, cast(UUID, profile_id))
        await session.commit()


async def embed_pod(ctx: Any, pod_id: str) -> None:
    """Fully implemented: build canonical text for a Pod, embed, store vector."""
    from app.modules.pods.service import Service as PodService  # noqa: PLC0415

    async with async_session() as session:
        svc = PodService()
        await svc.embed_pod(session, cast(UUID, pod_id))
        await session.commit()


async def send_notification(ctx: Any, **kwargs: Any) -> None:
    """TODO: send notification via email/push/in-app (stubbed in stage 6)."""
    logger.info('send_notification stub', extra={'kwargs': kwargs})


async def warm_og_card(ctx: Any, pod_id: str) -> None:
    """TODO: warm up the OpenGraph image for a Pod (stubbed in stage 6)."""
    logger.info('warm_og_card stub', extra={'pod_id': pod_id})


async def archive_stale_pods(ctx: Any) -> None:
    """Cron job: Pods inactive for 21 days move to 'inactive' status."""
    cutoff = datetime.now(UTC) - timedelta(days=21)
    async with async_session() as session:
        result = await session.execute(
            update(Pod)
            .where(Pod.status.in_(['open', 'active']))
            .where(Pod.last_activity_at < cutoff)
            .where(Pod.deleted_at.is_(None))
            .values(status='inactive')
            .returning(Pod.id)
        )
        archived_ids = [str(row[0]) for row in result.fetchall()]
        await session.commit()
    if archived_ids:
        logger.info(
            'archived stale pods', extra={'pod_ids': archived_ids, 'count': len(archived_ids)}
        )


async def _redis() -> redis.Redis:
    return redis.from_url(settings.redis_url, decode_responses=True)
