"""Teams service - business logic."""

from typing import Any
from uuid import UUID

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.modules.teams.models import Team


class Service:
    async def create(self, session: AsyncSession, data: Any) -> Team:
        team = Team(pod_id=data.pod_id, name=data.name)
        session.add(team)
        await session.commit()
        await session.refresh(team)
        return team

    async def list_for_pod(
        self, session: AsyncSession, pod_id: UUID
    ) -> list[Team]:
        result = await session.execute(
            select(Team).where(Team.pod_id == pod_id)
        )
        return list(result.scalars().all())
