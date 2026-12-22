"""Teams router - thin HTTP layer."""

from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db
from app.core.security import decode_token
from app.modules.teams.schemas import TeamCreate, TeamResponse
from app.modules.teams.service import Service

router = APIRouter(prefix="/v1/teams", tags=["teams"])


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


@router.post("", response_model=TeamResponse, status_code=status.HTTP_201_CREATED)
async def create_team(
    data: TeamCreate,
    authorization: str | None = None,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
) -> TeamResponse:
    _current_user(authorization)
    team = await svc.create(session, data)
    return TeamResponse.model_validate(team)


@router.get("/pods/{pod_id}", response_model=list[TeamResponse])
async def list_teams(
    pod_id: UUID,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
) -> list[TeamResponse]:
    teams = await svc.list_for_pod(session, pod_id)
    return [TeamResponse.model_validate(t) for t in teams]
