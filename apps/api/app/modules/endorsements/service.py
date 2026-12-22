"""Endorsements service - business logic."""

from typing import Any
from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.modules.endorsements.models import Endorsement


class Service:
    async def create(
        self, session: AsyncSession, data: Any, endorser_id: UUID
    ) -> Endorsement:
        # Duplicate check
        existing = await session.execute(
            select(Endorsement).where(
                Endorsement.endorser_id == endorser_id,
                Endorsement.endorsee_id == data.endorsee_id,
                Endorsement.pod_id == data.pod_id,
            )
        )
        if existing.scalar_one_or_none():
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Endorsement already exists",
            )

        endorsement = Endorsement(
            pod_id=data.pod_id,
            endorser_id=endorser_id,
            endorsee_id=data.endorsee_id,
        )
        session.add(endorsement)
        await session.commit()
        await session.refresh(endorsement)
        return endorsement

    async def list_for_pod(
        self, session: AsyncSession, pod_id: UUID
    ) -> list[Endorsement]:
        result = await session.execute(
            select(Endorsement).where(Endorsement.pod_id == pod_id)
        )
        return list(result.scalars().all())
