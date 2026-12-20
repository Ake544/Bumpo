"""Pytest configuration with async support and test database fixtures."""

import asyncio
from collections.abc import AsyncGenerator, Generator

import httpx
import pytest
from fastapi import FastAPI

from app.main import app


@pytest.fixture(scope='session')
def event_loop() -> Generator[asyncio.AbstractEventLoop, None, None]:
    loop = asyncio.new_event_loop()
    yield loop
    loop.close()


@pytest.fixture
def fastapi_app() -> FastAPI:
    return app


@pytest.fixture
async def client(fastapi_app: FastAPI) -> AsyncGenerator[httpx.AsyncClient, None]:
    transport = httpx.ASGITransport(app=fastapi_app)
    async with httpx.AsyncClient(transport=transport, base_url='http://testserver') as ac:
        yield ac
