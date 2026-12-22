"""Resources data models."""

import sqlalchemy as sa
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column

from app.core.base import Base, CreatedAt, Id, UpdatedAt


class Resource(Base):
    """A shared resource link on a Pod (GitHub, Drive, Figma, etc.)."""

    pod_id: Mapped[Id] = mapped_column(UUID(as_uuid=True), nullable=False)
    title: Mapped[str] = mapped_column(sa.String(200), nullable=False)
    url: Mapped[str] = mapped_column(sa.String, nullable=False)
    kind: Mapped[str] = mapped_column(sa.String(20), nullable=False, default='link')

    created_at: Mapped[CreatedAt]
    updated_at: Mapped[UpdatedAt]

    __table_args__ = (
        sa.Index('ix_resources_pod_id', 'pod_id'),
    )
