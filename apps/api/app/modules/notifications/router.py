"""Notifications router - thin HTTP layer."""

from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db
from app.core.security import decode_token
from app.modules.notifications.schemas import (
    NotificationMarkRead,
    NotificationResponse,
)
from app.modules.notifications.service import Service

router = APIRouter(prefix="/v1/notifications", tags=["notifications"])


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


@router.get("", response_model=list[NotificationResponse])
async def list_notifications(
    authorization: str | None = None,
    unread_only: bool = False,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
) -> list[NotificationResponse]:
    user_id = _current_user(authorization)
    notifs = await svc.list_for_user(session, user_id, unread_only)
    return [NotificationResponse.model_validate(n) for n in notifs]


@router.post("/mark-read", status_code=status.HTTP_204_NO_CONTENT)
async def mark_read(
    data: NotificationMarkRead,
    authorization: str | None = None,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
) -> None:
    user_id = _current_user(authorization)
    await svc.mark_read(session, user_id, data.notification_ids)
