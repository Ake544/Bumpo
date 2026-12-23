"""Backfill embeddings for existing profiles and pods.

Usage (from apps/api):
    uv run python scripts/backfill_embeddings.py [--kind all|profiles|pods]
"""

import argparse
import asyncio
from typing import Literal

from sqlalchemy import select

from app.core.db import async_session
from app.core.embeddings import embedding_service
from app.core.outbox import OutboxEvent
from app.modules.pods.models import Pod
from app.modules.profiles.models import Profile


async def backfill(kind: Literal['all', 'profiles', 'pods'] = 'all') -> None:
    provider = embedding_service()
    async with async_session() as session:
        if kind in ('all', 'profiles'):
            result = await session.execute(select(Profile).where(Profile.embedding.is_(None)))
            profiles = result.scalars().all()
            for profile in profiles:
                session.add(
                    OutboxEvent(
                        event_type='embedding.profile',
                        payload={'profile_id': str(profile.id)},
                    )
                )
            print(f'Queued {len(profiles)} profile embeddings')

        if kind in ('all', 'pods'):
            result = await session.execute(select(Pod).where(Pod.embedding.is_(None)))
            pods = result.scalars().all()
            for pod in pods:
                session.add(
                    OutboxEvent(
                        event_type='embedding.pod',
                        payload={'pod_id': str(pod.id)},
                    )
                )
            print(f'Queued {len(pods)} pod embeddings')

        await session.commit()
    print(f'Embedding backfill queued ({provider.model} v{provider.version})')


def main() -> None:
    parser = argparse.ArgumentParser(description='Backfill embeddings')
    parser.add_argument(
        '--kind',
        choices=['all', 'profiles', 'pods'],
        default='all',
        help='What to backfill (default: all)',
    )
    args = parser.parse_args()
    asyncio.run(backfill(args.kind))


if __name__ == '__main__':
    main()
