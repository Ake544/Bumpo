"""Sprint tasks service - business logic."""

from typing import Any
from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.modules.sprint_tasks.models import SprintTask


class Service:
    async def create(self, session: AsyncSession, data: Any) -> SprintTask:
        task = SprintTask(
            pod_id=data.pod_id,
            title=data.title,
            status=data.status,
            assignee_id=data.assignee_id,
        )
        session.add(task)
        await session.commit()
        await session.refresh(task)
        return task

    async def list_for_pod(
        self, session: AsyncSession, pod_id: UUID
    ) -> list[SprintTask]:
        result = await session.execute(
            select(SprintTask).where(SprintTask.pod_id == pod_id)
        )
        return list(result.scalars().all())

    async def update(
        self, session: AsyncSession, task_id: UUID, data: Any
    ) -> SprintTask:
        result = await session.execute(
            select(SprintTask).where(SprintTask.id == task_id)
        )
        task = result.scalar_one_or_none()
        if not task:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail="Task not found"
            )
        if data.title is not None:
            task.title = data.title
        if data.status is not None:
            task.status = data.status
        if data.assignee_id is not None:
            task.assignee_id = data.assignee_id
        await session.commit()
        await session.refresh(task)
        return task

    async def delete(
        self, session: AsyncSession, task_id: UUID
    ) -> None:
        result = await session.execute(
            select(SprintTask).where(SprintTask.id == task_id)
        )
        task = result.scalar_one_or_none()
        if not task:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail="Task not found"
            )
        await session.delete(task)
        await session.commit()
