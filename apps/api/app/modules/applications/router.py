"""Applications router - thin HTTP layer."""

from uuid import UUID

from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db
from app.core.rate_limit import rate_limit
from app.modules.applications.schemas import (
    ApplicationAccept,
    ApplicationCreate,
    ApplicationResponse,
)
from app.modules.applications.service import Service

router = APIRouter(prefix='/v1', tags=['applications'])


def get_service() -> Service:
    return Service()


@router.post(
    '/roles/{role_id}/applications',
    response_model=ApplicationResponse,
    status_code=status.HTTP_201_CREATED,
)
async def apply(
    role_id: UUID,
    data: ApplicationCreate,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
    applicant_id: UUID = Depends(lambda: UUID('00000000-0000-0000-0000-000000000002')),
) -> ApplicationResponse:
    """Apply to a role. Rate limit + duplicate checks enforced."""
    await rate_limit(
        None,
        key=f'apply:{role_id}:{applicant_id}',
        rate=1.0,
        capacity=5,
    )
    data.role_id = role_id
    application = await svc.apply(session, role_id, applicant_id, data)
    return ApplicationResponse.model_validate(application)


@router.get('/pods/{pod_id}/applications', response_model=list[ApplicationResponse])
async def list_applications(
    pod_id: UUID,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
    owner_id: UUID = Depends(lambda: UUID('00000000-0000-0000-0000-000000000001')),
) -> list[ApplicationResponse]:
    """List applications for a Pod (owner only)."""
    apps = await svc.list_applications(session, pod_id, owner_id)
    return [ApplicationResponse.model_validate(a) for a in apps]


@router.post('/applications/{application_id}/accept', response_model=ApplicationAccept)
async def accept_application(
    application_id: UUID,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
) -> ApplicationAccept:
    """Accept an application — one atomic transaction."""
    result = await svc.accept(session, application_id)
    return ApplicationAccept(**result)


@router.post(
    '/applications/{application_id}/shortlist',
    response_model=ApplicationResponse,
)
async def shortlist_application(
    application_id: UUID,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
    owner_id: UUID = Depends(lambda: UUID('00000000-0000-0000-0000-000000000001')),
) -> ApplicationResponse:
    """Shortlist an application (owner only)."""
    app = await svc.shortlist(session, application_id, owner_id)
    return ApplicationResponse.model_validate(app)


@router.post(
    '/applications/{application_id}/decline',
    response_model=ApplicationResponse,
)
async def decline_application(
    application_id: UUID,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
    owner_id: UUID = Depends(lambda: UUID('00000000-0000-0000-0000-000000000001')),
) -> ApplicationResponse:
    """Decline an application (owner only)."""
    app = await svc.decline(session, application_id, owner_id)
    return ApplicationResponse.model_validate(app)


@router.post(
    '/applications/{application_id}/withdraw',
    response_model=ApplicationResponse,
)
async def withdraw_application(
    application_id: UUID,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
    applicant_id: UUID = Depends(lambda: UUID('00000000-0000-0000-0000-000000000002')),
) -> ApplicationResponse:
    """Withdraw an application (applicant only)."""
    app = await svc.withdraw(session, application_id, applicant_id)
    return ApplicationResponse.model_validate(app)
