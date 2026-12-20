"""Shared SQLAlchemy declarative base.

All module models inherit from Base so Alembic sees a single metadata for
autogenerate. Provides UUIDv7 primary keys, created_at/updated_at timestamps,
and optional soft-delete (deleted_at) on user-content tables.
"""

import uuid
from datetime import datetime
from typing import Annotated

from pgvector.sqlalchemy import Vector  # type: ignore[import-untyped]
from sqlalchemy import DateTime, func
from sqlalchemy.orm import DeclarativeBase, Mapped, declared_attr, mapped_column

Id = Annotated[
    uuid.UUID,
    mapped_column(primary_key=True, default=uuid.uuid4),
]
CreatedAt = Annotated[
    datetime,
    mapped_column(DateTime(timezone=True), server_default=func.now(), nullable=False),
]
UpdatedAt = Annotated[
    datetime,
    mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    ),
]
DeletedAt = Annotated[
    datetime | None,
    mapped_column(DateTime(timezone=True), nullable=True, default=None),
]
Vector1024 = Annotated[list[float], mapped_column(Vector(1024), nullable=True)]


class Base(DeclarativeBase):
    """Base with id + created_at/updated_at on every table."""

    @declared_attr.directive
    def __tablename__(cls) -> str:  # noqa: N805
        return cls.__name__.lower()

    id: Mapped[Id]
    created_at: Mapped[CreatedAt]
    updated_at: Mapped[UpdatedAt]

    def __repr__(self) -> str:
        return f'<{self.__class__.__name__} id={self.id}>'
