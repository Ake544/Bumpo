"""Connections router - thin HTTP layer."""

from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db
from app.core.security import decode_token
from app.modules.connections.schemas import (
    ConnectionCreate,
    ConnectionResponse,
)
from app.modules.connections.service import Service

router = APIRouter(prefix="/v1/connections", tags=["connections"])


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


@router.post("", response_model=ConnectionResponse, status_code=status.HTTP_201_CREATED)
async def connect(
    data: ConnectionCreate,
    authorization: str | None = None,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
) -> ConnectionResponse:
    user_id = _current_user(authorization)
    conn = await svc.connect(session, user_id, data)
    return ConnectionResponse.model_validate(conn)


@router.get("", response_model=list[ConnectionResponse])
async def list_connections(
    authorization: str | None = None,
    status: str | None = Query(None),
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
) -> list[ConnectionResponse]:
    user_id = _current_user(authorization)
    conns = await svc.list_connections(session, user_id, status)
    return [ConnectionResponse.model_validate(c) for c in conns]


@router.post("/{connection_id}/accept", response_model=ConnectionResponse)
async def accept_connection(
    connection_id: UUID,
    authorization: str | None = None,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
) -> ConnectionResponse:
    user_id = _current_user(authorization)
    conn = await svc.accept(session, connection_id, user_id)
    return ConnectionResponse.model_validate(conn)


@router.post("/{connection_id}/decline", response_model=ConnectionResponse)
async def decline_connection(
    connection_id: UUID,
    authorization: str | None = None,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
) -> ConnectionResponse:
    user_id = _current_user(authorization)
    conn = await svc.decline(session, connection_id, user_id)
    return ConnectionResponse.model_validate(conn)
