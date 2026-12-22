"""Notifications service - business logic."""

from uuid import UUID

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.modules.notifications.models import Notification


class Service:
    async def list_for_user(
        self, session: AsyncSession, user_id: UUID, unread_only: bool = False
    ) -> list[Notification]:
        q = select(Notification).where(Notification.user_id == user_id)
        if unread_only:
            q = q.where(Notification.read == False)  # noqa: E712
        result = await session.execute(q)
        return list(result.scalars().all())

    async def mark_read(
        self, session: AsyncSession, user_id: UUID, ids: list[UUID]
    ) -> int:
        result = await session.execute(
            select(Notification).where(
                Notification.id.in_(ids), Notification.user_id == user_id
            )
        )
        notifs = result.scalars().all()
        count = 0
        for n in notifs:
            if not n.read:
                n.read = True
                count += 1
        await session.commit()
        return count
