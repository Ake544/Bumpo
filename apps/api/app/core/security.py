"""JWT utilities (access + rotating refresh) and argon2id password hashing."""

import secrets
from datetime import UTC, datetime, timedelta
from typing import Any, cast

from jose import jwt  # type: ignore[import-untyped]
from passlib.context import CryptContext  # type: ignore[import-untyped]

from app.core.config import settings

ALGORITHM = settings.algorithm

pwd_context = CryptContext(
    schemes=['argon2id'],
    deprecated='auto',
    argon2__time_cost=settings.argon2_time_cost,
    argon2__memory_cost=settings.argon2_memory_cost,
    argon2__parallelism=settings.argon2_parallelism,
)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    return cast(bool, pwd_context.verify(plain_password, hashed_password))


def get_password_hash(password: str) -> str:
    return cast(str, pwd_context.hash(password))


def create_access_token(subject: str, expires_delta: timedelta | None = None) -> str:
    expire = datetime.now(UTC) + (
        expires_delta or timedelta(minutes=settings.access_token_expire_minutes)
    )
    to_encode: dict[str, Any] = {'sub': subject, 'exp': expire, 'type': 'access'}
    return cast(str, jwt.encode(to_encode, settings.secret_key, algorithm=ALGORITHM))


def create_refresh_token(subject: str) -> str:
    expire = datetime.now(UTC) + timedelta(days=settings.refresh_token_expire_days)
    to_encode: dict[str, Any] = {
        'sub': subject,
        'exp': expire,
        'type': 'refresh',
        'jti': secrets.token_urlsafe(16),
    }
    return cast(str, jwt.encode(to_encode, settings.secret_key, algorithm=ALGORITHM))


def decode_token(token: str) -> dict[str, Any]:
    return cast(dict[str, Any], jwt.decode(token, settings.secret_key, algorithms=[ALGORITHM]))
