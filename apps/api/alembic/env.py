import asyncio
from logging.config import fileConfig

from sqlalchemy import pool
from sqlalchemy.engine import Connection
from sqlalchemy.ext.asyncio import async_engine_from_config

from alembic import context
from app.core.config import settings
from app.modules.admin.models import Base as AdminBase  # noqa: F401
from app.modules.applications.models import Base as ApplicationsBase  # noqa: F401
from app.modules.auth.models import Base as AuthBase  # noqa: F401
from app.modules.chat.models import Base as ChatBase  # noqa: F401
from app.modules.connections.models import Base as ConnectionsBase  # noqa: F401
from app.modules.discovery.models import Base as DiscoveryBase  # noqa: F401
from app.modules.embeddings.models import Base as EmbeddingsBase  # noqa: F401
from app.modules.links.models import Base as LinksBase  # noqa: F401
from app.modules.media.models import Base as MediaBase  # noqa: F401
from app.modules.notifications.models import Base as NotificationsBase  # noqa: F401
from app.modules.pods.models import Base as PodsBase  # noqa: F401
from app.modules.profiles.models import Base as ProfilesBase  # noqa: F401
from app.modules.roles.models import Base as RolesBase  # noqa: F401
from app.modules.teams.models import Base as TeamsBase  # noqa: F401
from app.modules.trust.models import Base as TrustBase  # noqa: F401
from app.modules.users.models import Base as UsersBase  # noqa: F401
from app.modules.workspace.models import Base as WorkspaceBase  # noqa: F401

# this is the Alembic Config object, which provides
# access to the values within the .ini file in use.
config = context.config

if config.config_file_name is not None:
    fileConfig(config.config_file_name)

# All module bases share one metadata via a common declarative base in
# app/models/base.py once created; for now each module defines its own Base.
target_metadata = None  # set below in run_migrations_offline/online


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


def do_run_migrations(connection: Connection) -> None:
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
