"""Endorsements data models."""

import sqlalchemy as sa
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column

from app.core.base import Base, CreatedAt, Id, UpdatedAt


class Endorsement(Base):
    """A peer endorsement on a Pod (unique endorser+endorsee+pod)."""

    pod_id: Mapped[Id] = mapped_column(UUID(as_uuid=True), nullable=False)
    endorser_id: Mapped[Id] = mapped_column(UUID(as_uuid=True), nullable=False)
    endorsee_id: Mapped[Id] = mapped_column(UUID(as_uuid=True), nullable=False)

    created_at: Mapped[CreatedAt]
    updated_at: Mapped[UpdatedAt]

    __table_args__ = (
        sa.UniqueConstraint(
            'endorser_id', 'endorsee_id', 'pod_id',
            name='uq_endorsement_endorser_endorsee_pod',
        ),
        sa.Index('ix_endorsements_pod_id', 'pod_id'),
    )
