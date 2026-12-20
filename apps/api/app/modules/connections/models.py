"""Connections data models."""

from sqlalchemy import Index, UniqueConstraint, text
from sqlalchemy.orm import Mapped, mapped_column

from app.core.base import Base, CreatedAt, Id, UpdatedAt


class Connection(Base):
    """A peer connection between two users."""

    user_id: Mapped[Id]
    peer_id: Mapped[Id]
    status: Mapped[str] = mapped_column(
        nullable=False, default='pending'
    )  # pending|accepted|blocked

    created_at: Mapped[CreatedAt]
    updated_at: Mapped[UpdatedAt]

    __table_args__ = (
        UniqueConstraint('user_id', 'peer_id', name='uq_connection_user_peer'),
        Index('ix_connections_user_id', 'user_id'),
        Index('ix_connections_peer_id', 'peer_id'),
        Index('ix_connections_status', 'status'),
    )


class DmUnlock(Base):
    """Grants a user access to a DM conversation (gate: must exist to DM)."""

    conversation_id: Mapped[Id]
    user_id: Mapped[Id]
    unlocked_by: Mapped[Id]
    unlocked_at: Mapped[CreatedAt] = mapped_column(server_default=text('now()'), nullable=False)

    created_at: Mapped[CreatedAt]
    updated_at: Mapped[UpdatedAt]

    __table_args__ = (
        UniqueConstraint('conversation_id', 'user_id', name='uq_dm_unlock_conversation_user'),
        Index('ix_dm_unlocks_conversation_id', 'conversation_id'),
        Index('ix_dm_unlocks_user_id', 'user_id'),
    )
