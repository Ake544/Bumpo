"""Endorsements router - thin HTTP layer."""

from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db
from app.core.security import decode_token
from app.modules.endorsements.schemas import (
    EndorsementCreate,
    EndorsementResponse,
)
from app.modules.endorsements.service import Service

router = APIRouter(prefix="/v1/endorsements", tags=["endorsements"])


def get_service() -> Service:
    return Service()


def _current_user(authorization: str | None) -> UUID:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Missing bearer token"
        )
    token = authorization.split(" ", 1)[1]
    try:
        return UUID(decode_token(token)["sub"])
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid access token"
        ) from None


@router.post("", response_model=EndorsementResponse, status_code=status.HTTP_201_CREATED)
async def create_endorsement(
    data: EndorsementCreate,
    authorization: str | None = None,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
) -> EndorsementResponse:
    user_id = _current_user(authorization)
    endorsement = await svc.create(session, data, user_id)
    return EndorsementResponse.model_validate(endorsement)


@router.get("/pods/{pod_id}", response_model=list[EndorsementResponse])
async def list_endorsements(
    pod_id: UUID,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
) -> list[EndorsementResponse]:
    endorsements = await svc.list_for_pod(session, pod_id)
    return [EndorsementResponse.model_validate(e) for e in endorsements]
