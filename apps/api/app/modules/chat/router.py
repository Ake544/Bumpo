"""Chat router - thin HTTP layer."""

from typing import Any
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db
from app.core.security import decode_token
from app.modules.chat.service import Service

router = APIRouter(prefix='/v1/conversations', tags=['chat'])


def get_service() -> Service:
    return Service()


def _current_user(authorization: str | None) -> UUID:
    if not authorization or not authorization.startswith('Bearer '):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='Missing bearer token')
    token = authorization.split(' ', 1)[1]
    try:
        payload = decode_token(token)
        return UUID(payload['sub'])
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail='Invalid access token'
        ) from None


@router.get('/{conversation_id}/messages')
async def get_messages(  # noqa: PLR0913, PLR0917
    conversation_id: UUID,
    authorization: str | None = None,
    limit: int = Query(50, ge=1, le=100),
    cursor: str | None = Query(None),
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
) -> Any:
    user_id = _current_user(authorization)
    return await svc.get_messages(session, conversation_id, user_id, limit=limit, cursor=cursor)


@router.post('/{conversation_id}/messages', status_code=status.HTTP_201_CREATED)
async def send_message(
    conversation_id: UUID,
    body: dict[str, Any],
    authorization: str | None = None,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
) -> Any:
    user_id = _current_user(authorization)
    return await svc.send_message(
        session=session,
        conversation_id=conversation_id,
        sender_id=user_id,
        kind=body.get('kind', 'text'),
        body=body.get('body', ''),
        client_msg_id=body.get('client_msg_id'),
        reply_to=body.get('reply_to'),
    )
