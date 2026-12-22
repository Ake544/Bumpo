"""Sprint tasks data models."""

import sqlalchemy as sa
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column

from app.core.base import Base, CreatedAt, Id, UpdatedAt


class SprintTask(Base):
    """A task in a Pod's 14-day sprint board."""

    pod_id: Mapped[Id] = mapped_column(UUID(as_uuid=True), nullable=False)
    title: Mapped[str] = mapped_column(sa.String(200), nullable=False)
    status: Mapped[str] = mapped_column(
        sa.String(20), nullable=False, default='todo'
    )  # todo|in_progress|done
    assignee_id: Mapped[Id | None] = mapped_column(UUID(as_uuid=True), nullable=True)

    created_at: Mapped[CreatedAt]
    updated_at: Mapped[UpdatedAt]

    __table_args__ = (
        sa.CheckConstraint(
            "status IN ('todo','in_progress','done')", name='chk_sprint_task_status'
        ),
        sa.Index('ix_sprint_tasks_pod_id', 'pod_id'),
    )
