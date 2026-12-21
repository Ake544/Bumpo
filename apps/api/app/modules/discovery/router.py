"""Discovery router - thin HTTP layer."""

from typing import Any
from uuid import UUID

from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db
from app.core.security import decode_token
from app.modules.discovery.service import Service

router = APIRouter(prefix='/v1', tags=['discovery'])


def get_service() -> Service:
    return Service()


def _current_user(authorization: str | None) -> UUID | None:
    if not authorization or not authorization.startswith('Bearer '):
        return None
    token = authorization.split(' ', 1)[1]
    try:
        return UUID(decode_token(token)['sub'])
    except Exception:
        return None


@router.get('/feed/pods')
async def feed_pods(  # noqa: PLR0913, PLR0917
    country_code: str | None = Query(None),
    city: str | None = Query(None),
    language: str | None = Query(None),
    limit: int = Query(20, ge=1, le=50),
    cursor: str | None = Query(None),
    authorization: str | None = None,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
) -> Any:
    user_id = _current_user(authorization)
    langs = [language] if language else None
    return await svc.feed_pods(
        session,
        user_id,
        country_code=country_code,
        city=city,
        languages=langs,
        limit=limit,
        cursor=cursor,
    )


@router.get('/search')
async def search(  # noqa: PLR0913, PLR0917
    q: str | None = Query(None),
    category: str | None = Query(None),
    country_code: str | None = Query(None),
    city: str | None = Query(None),
    is_remote: bool | None = Query(None),
    language: str | None = Query(None),
    compensation_type: str | None = Query(None),
    hours_min: int | None = Query(None),
    hours_max: int | None = Query(None),
    limit: int = Query(20, ge=1, le=50),
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
) -> Any:
    return await svc.search(
        session,
        query=q,
        category=category,
        country_code=country_code,
        city=city,
        is_remote=is_remote,
        language=language,
        compensation_type=compensation_type,
        hours_min=hours_min,
        hours_max=hours_max,
        limit=limit,
    )
