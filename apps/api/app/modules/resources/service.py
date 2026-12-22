"""Resources service - business logic."""

from typing import Any
from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.modules.resources.models import Resource


class Service:
    async def create(self, session: AsyncSession, data: Any) -> Resource:
        res = Resource(
            pod_id=data.pod_id,
            title=data.title,
            url=data.url,
            kind=data.kind,
        )
        session.add(res)
        await session.commit()
        await session.refresh(res)
        return res

    async def list_for_pod(
        self, session: AsyncSession, pod_id: UUID
    ) -> list[Resource]:
        result = await session.execute(
            select(Resource).where(Resource.pod_id == pod_id)
        )
        return list(result.scalars().all())

    async def delete(
        self, session: AsyncSession, resource_id: UUID
    ) -> None:
        result = await session.execute(
            select(Resource).where(Resource.id == resource_id)
        )
        res = result.scalar_one_or_none()
        if not res:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail="Resource not found"
            )
        await session.delete(res)
        await session.commit()
