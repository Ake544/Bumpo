"""Teams data models."""

import sqlalchemy as sa
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column

from app.core.base import Base, CreatedAt, Id, UpdatedAt


class Team(Base):
    """A team within a Pod (sub-grouping for larger Pods)."""

    pod_id: Mapped[Id] = mapped_column(UUID(as_uuid=True), nullable=False)
    name: Mapped[str] = mapped_column(sa.String(200), nullable=False)

    created_at: Mapped[CreatedAt]
    updated_at: Mapped[UpdatedAt]

    __table_args__ = (
        sa.Index('ix_teams_pod_id', 'pod_id'),
    )
