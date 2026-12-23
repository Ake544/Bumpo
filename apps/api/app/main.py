"""FastAPI application entry point."""

from typing import Any

import sentry_sdk
from fastapi import FastAPI

from app.core.config import settings
from app.core.cors import add_cors
from app.core.csrf import CSRFMiddleware
from app.core.db import engine
from app.core.error_handler import add_error_handlers
from app.core.logging import RequestIDMiddleware, configure_logging
from app.core.redis import close_redis
from app.modules.applications.router import router as applications_router
from app.modules.auth.router import router as auth_router
from app.modules.chat.router import router as chat_router
from app.modules.connections.router import router as connections_router
from app.modules.discovery.router import router as discovery_router
from app.modules.endorsements.router import router as endorsements_router
from app.modules.notifications.router import router as notifications_router
from app.modules.pods.router import router as pods_router
from app.modules.resources.router import router as resources_router
from app.modules.sprint_tasks.router import router as sprint_tasks_router
from app.modules.teams.router import router as teams_router

configure_logging()

if settings.sentry_dsn:
    sentry_sdk.init(
        dsn=settings.sentry_dsn,
        environment=settings.environment,
        release='bumpo@0.1.0',
        traces_sample_rate=0.1,
        send_default_pii=False,
    )

app = FastAPI(title='Bumpo API', version='0.1.0')

app.add_middleware(RequestIDMiddleware)
add_cors(app)
app.add_middleware(CSRFMiddleware)
add_error_handlers(app)

app.include_router(auth_router)
app.include_router(pods_router)
app.include_router(applications_router)
app.include_router(chat_router)
app.include_router(discovery_router)
app.include_router(connections_router)
app.include_router(resources_router)
app.include_router(sprint_tasks_router)
app.include_router(notifications_router)
app.include_router(teams_router)
app.include_router(endorsements_router)


@app.on_event('shutdown')
async def shutdown() -> None:
    await close_redis()
    await engine.dispose()


@app.get('/health')
async def health() -> dict[str, Any]:
    return {'status': 'ok', 'environment': settings.environment}


@app.get('/ready')
async def ready() -> dict[str, Any]:
    return {'status': 'ready', 'environment': settings.environment}
