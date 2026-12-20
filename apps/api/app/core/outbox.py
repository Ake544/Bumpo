"""Outbox events model — cross-cutting state-change event log."""

from typing import TYPE_CHECKING, Any

from sqlalchemy import Index
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column

from app.core.base import Base, CreatedAt

if TYPE_CHECKING:
    pass


class OutboxEvent(Base):
    """An event written to the outbox table in the same transaction as a state change.

    A worker poller reads unprocessed rows and dispatches them (embeddings,
    notifications, WS broadcasts, OG card warm-up).
    """

    event_type: Mapped[str] = mapped_column(
        nullable=False
    )  # e.g. pod.published, application.accepted
    payload: Mapped[dict[str, Any]] = mapped_column(JSONB, nullable=False)
    processed_at: Mapped[CreatedAt | None] = mapped_column(nullable=True)
    error: Mapped[str | None] = mapped_column(nullable=True)

    created_at: Mapped[CreatedAt]

    __table_args__ = (
        Index('ix_outbox_events_processed_at', 'processed_at'),
        Index('ix_outbox_events_created_at', 'created_at'),
        Index('ix_outbox_events_event_type', 'event_type'),
    )
