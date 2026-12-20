"""Pods router - thin HTTP layer."""

from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db
from app.modules.pods.schemas import (
    PodCreate,
    PodListResponse,
    PodPublish,
    PodResponse,
)
from app.modules.pods.service import Service

router = APIRouter(prefix='/v1/pods', tags=['pods'])


def get_service() -> Service:
    return Service()


@router.post('', response_model=PodResponse, status_code=status.HTTP_201_CREATED)
async def create_pod(
    data: PodCreate,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
    owner_id: UUID = Depends(lambda: UUID('00000000-0000-0000-0000-000000000001')),
) -> PodResponse:
    """Create a draft Pod."""
    pod = await svc.create_draft(session, owner_id, data)
    return PodResponse.model_validate(pod)


@router.post('/{pod_id}/publish', response_model=PodResponse)
async def publish_pod(
    pod_id: UUID,
    data: PodPublish,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
    owner_id: UUID = Depends(lambda: UUID('00000000-0000-0000-0000-000000000001')),
) -> PodResponse:
    """Publish a draft Pod with the 3-field gate."""
    pod = await svc.publish(session, pod_id, data)
    if not pod:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Pod not found')
    return PodResponse.model_validate(pod)


@router.get('/{pod_id}', response_model=PodResponse)
async def get_pod(
    pod_id: UUID,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
) -> PodResponse:
    """Get a Pod by ID."""
    pod = await svc.get_pod(session, pod_id)
    if not pod:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Pod not found')
    return PodResponse.model_validate(pod)


@router.get('/me', response_model=list[PodListResponse])
async def list_own_pods(
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
    owner_id: UUID = Depends(lambda: UUID('00000000-0000-0000-0000-000000000001')),
) -> list[PodListResponse]:
    """List Pods owned by the current user."""
    pods = await svc.list_own_pods(session, owner_id)
    return [PodListResponse.model_validate(p) for p in pods]
