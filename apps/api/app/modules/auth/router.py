"""Auth router - thin HTTP layer."""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db
from app.core.rate_limit import rate_limit
from app.core.security import decode_token
from app.modules.auth.schemas import LoginRequest, MeResponse, SignupRequest, TokenResponse
from app.modules.auth.service import Service

router = APIRouter(prefix='/v1/auth', tags=['auth'])


def get_service() -> Service:
    return Service()


@router.post('/signup', response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
async def signup(
    data: SignupRequest,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
) -> TokenResponse:
    await rate_limit(None, key=f'signup:{data.email}', rate=1.0, capacity=5)  # type: ignore[arg-type]
    user = await svc.signup(session, data)
    tokens = await svc.tokens_for_user(user)
    return TokenResponse(**tokens)


@router.post('/login', response_model=TokenResponse)
async def login(
    data: LoginRequest,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
) -> TokenResponse:
    await rate_limit(None, key=f'login:{data.email}', rate=1.0, capacity=5)  # type: ignore[arg-type]
    user = await svc.authenticate(session, data.email, data.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail='Invalid email or password',
        )
    tokens = await svc.tokens_for_user(user)
    return TokenResponse(**tokens)


@router.post('/refresh', response_model=TokenResponse)
async def refresh(
    refresh_token: str,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
) -> TokenResponse:
    try:
        payload = decode_token(refresh_token)
        if payload.get('type') != 'refresh':
            raise ValueError('not a refresh token')  # noqa: TRY003
        user_id = payload['sub']
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail='Invalid refresh token',
        ) from None
    user = await svc.get_current_user(session, user_id)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail='User not found',
        )
    tokens = await svc.tokens_for_user(user)
    return TokenResponse(**tokens)


@router.get('/me', response_model=MeResponse)
async def me(
    authorization: str | None = None,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
) -> MeResponse:
    if not authorization or not authorization.startswith('Bearer '):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail='Missing bearer token',
        )
    token = authorization.split(' ', 1)[1]
    try:
        payload = decode_token(token)
        if payload.get('type') != 'access':
            raise ValueError('not an access token')  # noqa: TRY003
        user_id = payload['sub']
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail='Invalid access token',
        ) from None
    user = await svc.get_current_user(session, user_id)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail='User not found',
        )
    return MeResponse(
        id=str(user.id),
        email=user.email,
        country_code=user.country_code,
        city=user.city,
        is_active=user.is_active,
        is_verified=user.is_verified,
    )
