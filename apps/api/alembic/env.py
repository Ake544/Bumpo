import asyncio
import sys
from logging.config import fileConfig
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from sqlalchemy import pool
from sqlalchemy.engine import Connection as SAConnection
from sqlalchemy.ext.asyncio import async_engine_from_config

from alembic import context
from app.core.base import Base
from app.core.config import settings
from app.core.outbox import OutboxEvent  # noqa: F401
from app.modules.applications.models import Application, PodMember  # noqa: F401
from app.modules.auth.models import User  # noqa: F401
from app.modules.chat.models import (  # noqa: F401
    Conversation,
    ConversationMember,
    Message,
    MessageReaction,
)
from app.modules.connections.models import Connection, DmUnlock  # noqa: F401
from app.modules.pods.models import Pod, PodRole  # noqa: F401
from app.modules.profiles.models import (  # noqa: F401
    Profile,
    ProofLink,
    Skill,
    UserSkill,
)

# this is the Alembic Config object, which provides
# access to the values within the .ini file in use.
config = context.config

if config.config_file_name is not None:
    fileConfig(config.config_file_name)

target_metadata = Base.metadata


def get_url() -> str:
    return settings.database_url


def run_migrations_offline() -> None:
    url = get_url()
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={'paramstyle': 'named'},
        compare_type=True,
    )

    with context.begin_transaction():
        context.run_migrations()


def do_run_migrations(connection: SAConnection) -> None:
    context.configure(
        connection=connection,
        target_metadata=target_metadata,
        compare_type=True,
    )

    with context.begin_transaction():
        context.run_migrations()


async def run_async_migrations() -> None:
    connectable = async_engine_from_config(
        {'sqlalchemy.url': get_url()},
        prefix='sqlalchemy.',
        poolclass=pool.NullPool,
    )

    async with connectable.connect() as connection:
        await connection.run_sync(do_run_migrations)

    await connectable.dispose()


def run_migrations_online() -> None:
    asyncio.run(run_async_migrations())


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
