"""Health endpoint tests."""

import httpx
import pytest


@pytest.mark.asyncio
async def test_health(client: httpx.AsyncClient) -> None:
    resp = await client.get('/health')
    assert resp.status_code == 200  # noqa: PLR2004
    assert resp.json()['status'] == 'ok'


@pytest.mark.asyncio
async def test_ready(client: httpx.AsyncClient) -> None:
    resp = await client.get('/ready')
    assert resp.status_code == 200  # noqa: PLR2004
    assert resp.json()['status'] == 'ready'
