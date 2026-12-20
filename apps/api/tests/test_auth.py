"""Auth endpoint tests.

Requires a test PostgreSQL database (see DATABASE_URL env var).
Run with: DATABASE_URL=postgresql+asyncpg://... uv run pytest tests/test_auth.py
"""

import pytest
from httpx import AsyncClient
from sqlalchemy import text

from app.core.db import async_session


@pytest.mark.asyncio
async def test_signup_login_refresh_me(client: AsyncClient) -> None:
    # Signup
    resp = await client.post(
        '/v1/auth/signup',
        json={
            'email': 'hana@example.com',
            'password': 'securepass123',
            'country_code': 'ET',
            'city': 'Addis Ababa',
            'language': 'am',
        },
    )
    assert resp.status_code == 201  # noqa: PLR2004
    data = resp.json()
    assert 'access_token' in data
    assert 'refresh_token' in data
    assert data['token_type'] == 'bearer'

    access_token = data['access_token']
    refresh_token = data['refresh_token']

    # Login
    resp = await client.post(
        '/v1/auth/login',
        json={'email': 'hana@example.com', 'password': 'securepass123'},
    )
    assert resp.status_code == 200  # noqa: PLR2004
    login_data = resp.json()
    assert 'access_token' in login_data

    # GET /me
    resp = await client.get('/v1/me', headers={'Authorization': f'Bearer {access_token}'})
    assert resp.status_code == 200  # noqa: PLR2004
    me_data = resp.json()
    assert me_data['email'] == 'hana@example.com'
    assert me_data['country_code'] == 'ET'
    assert me_data['city'] == 'Addis Ababa'

    # Refresh
    resp = await client.post('/v1/auth/refresh', json={'refresh_token': refresh_token})
    assert resp.status_code == 200  # noqa: PLR2004
    refresh_data = resp.json()
    assert 'access_token' in refresh_data

    # Cleanup
    async with async_session() as session:
        await session.execute(
            text('DELETE FROM users WHERE email = :email'), {'email': 'hana@example.com'}
        )
        await session.commit()


@pytest.mark.asyncio
async def test_signup_duplicate_email(client: AsyncClient) -> None:
    await client.post(
        '/v1/auth/signup',
        json={
            'email': 'dup@example.com',
            'password': 'securepass123',
            'country_code': 'ET',
        },
    )
    resp = await client.post(
        '/v1/auth/signup',
        json={
            'email': 'dup@example.com',
            'password': 'securepass123',
            'country_code': 'ET',
        },
    )
    assert resp.status_code == 409  # noqa: PLR2004

    async with async_session() as session:
        await session.execute(
            text('DELETE FROM users WHERE email = :email'), {'email': 'dup@example.com'}
        )
        await session.commit()


@pytest.mark.asyncio
async def test_login_wrong_password(client: AsyncClient) -> None:
    await client.post(
        '/v1/auth/signup',
        json={
            'email': 'wrong@example.com',
            'password': 'securepass123',
            'country_code': 'ET',
        },
    )
    resp = await client.post(
        '/v1/auth/login',
        json={'email': 'wrong@example.com', 'password': 'wrongpassword'},
    )
    assert resp.status_code == 401  # noqa: PLR2004

    async with async_session() as session:
        await session.execute(
            text('DELETE FROM users WHERE email = :email'), {'email': 'wrong@example.com'}
        )
        await session.commit()


@pytest.mark.asyncio
async def test_missing_country_code(client: AsyncClient) -> None:
    resp = await client.post(
        '/v1/auth/signup',
        json={
            'email': 'nocountry@example.com',
            'password': 'securepass123',
        },
    )
    assert resp.status_code == 422  # noqa: PLR2004
