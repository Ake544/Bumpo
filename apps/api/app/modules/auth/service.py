"""Auth service - business logic."""

import uuid
from typing import Any

from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.security import (
    create_access_token,
    create_refresh_token,
    get_password_hash,
    verify_password,
)
from app.modules.auth.models import User


class Service:
    async def signup(self, session: AsyncSession, data: Any) -> User:
        existing = await session.execute(select(User).where(User.email == data.email))
        if existing.scalar_one_or_none():
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail='Email already registered',
            )
        user = User(
            email=data.email,
            password_hash=get_password_hash(data.password),
            country_code=data.country_code,
            city=data.city,
        )
        session.add(user)
        await session.commit()
        await session.refresh(user)
        return user

    async def authenticate(self, session: AsyncSession, email: str, password: str) -> User | None:
        result = await session.execute(select(User).where(User.email == email))
        user = result.scalar_one_or_none()
        if not user or not verify_password(password, user.password_hash):
            return None
        return user

    async def tokens_for_user(self, user: User) -> dict[str, str]:
        return {
            'access_token': create_access_token(subject=str(user.id)),
            'refresh_token': create_refresh_token(subject=str(user.id)),
            'token_type': 'bearer',
        }

    async def get_current_user(self, session: AsyncSession, user_id: str) -> User | None:
        result = await session.execute(select(User).where(User.id == uuid.UUID(user_id)))
        return result.scalar_one_or_none()
