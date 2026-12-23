"""Day 5 worker tests.

Requires a test PostgreSQL database (see DATABASE_URL env var).
Run with: DATABASE_URL=postgresql+asyncpg://... uv run pytest tests/test_day5_worker.py
"""

from datetime import UTC, datetime, timedelta

import pytest
from sqlalchemy import select

from app.core.db import async_session
from app.modules.pods.models import Pod
from app.worker.jobs import archive_stale_pods


@pytest.mark.asyncio
async def test_archive_stale_pods_archive_inactive_21_days() -> None:
    """Pods with no activity for 21 days move to 'inactive'."""
    async with async_session() as session:
        stale = Pod(
            owner_id='00000000-0000-0000-0000-000000000001',
            title='Stale Pod',
            category='startup',
            status='open',
            country_code='ET',
            last_activity_at=datetime.now(UTC) - timedelta(days=22),
        )
        fresh = Pod(
            owner_id='00000000-0000-0000-0000-000000000002',
            title='Fresh Pod',
            category='startup',
            status='open',
            country_code='ET',
            last_activity_at=datetime.now(UTC) - timedelta(days=5),
        )
        shipped = Pod(
            owner_id='00000000-0000-0000-0000-000000000003',
            title='Shipped Pod',
            category='startup',
            status='shipped',
            country_code='ET',
            last_activity_at=datetime.now(UTC) - timedelta(days=30),
        )
        session.add_all([stale, fresh, shipped])
        await session.commit()

    await archive_stale_pods(None)

    async with async_session() as session:
        result = await session.execute(select(Pod).where(Pod.title == 'Stale Pod'))
        stale_pod = result.scalar_one()
        assert stale_pod.status == 'inactive'

        result = await session.execute(select(Pod).where(Pod.title == 'Fresh Pod'))
        fresh_pod = result.scalar_one()
        assert fresh_pod.status == 'open'

        result = await session.execute(select(Pod).where(Pod.title == 'Shipped Pod'))
        shipped_pod = result.scalar_one()
        assert shipped_pod.status == 'shipped'
