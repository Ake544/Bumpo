"""Sprint tasks router - thin HTTP layer."""

from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db
from app.core.security import decode_token
from app.modules.sprint_tasks.schemas import (
    SprintTaskCreate,
    SprintTaskResponse,
    SprintTaskUpdate,
)
from app.modules.sprint_tasks.service import Service

router = APIRouter(prefix="/v1/sprint-tasks", tags=["sprint-tasks"])


def get_service() -> Service:
    return Service()


def _current_user(authorization: str | None) -> UUID:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Missing bearer token")
    token = authorization.split(" ", 1)[1]
    try:
        return UUID(decode_token(token)["sub"])
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid access token"
        ) from None


@router.post("", response_model=SprintTaskResponse, status_code=status.HTTP_201_CREATED)
async def create_task(
    data: SprintTaskCreate,
    authorization: str | None = None,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
) -> SprintTaskResponse:
    _current_user(authorization)
    task = await svc.create(session, data)
    return SprintTaskResponse.model_validate(task)


@router.get("/pods/{pod_id}", response_model=list[SprintTaskResponse])
async def list_tasks(
    pod_id: UUID,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
) -> list[SprintTaskResponse]:
    tasks = await svc.list_for_pod(session, pod_id)
    return [SprintTaskResponse.model_validate(t) for t in tasks]


@router.patch("/{task_id}", response_model=SprintTaskResponse)
async def update_task(
    task_id: UUID,
    data: SprintTaskUpdate,
    authorization: str | None = None,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
) -> SprintTaskResponse:
    _current_user(authorization)
    task = await svc.update(session, task_id, data)
    return SprintTaskResponse.model_validate(task)


@router.delete("/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_task(
    task_id: UUID,
    authorization: str | None = None,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
) -> None:
    _current_user(authorization)
    await svc.delete(session, task_id)
