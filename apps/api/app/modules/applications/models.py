"""Applications data models."""

from typing import TYPE_CHECKING

from sqlalchemy import ForeignKey, Index, UniqueConstraint, text
from sqlalchemy.orm import Mapped, mapped_column

from app.core.base import Base, CreatedAt, Id, UpdatedAt


class Application(Base):
    """A builder's application to a Pod role."""

    role_id: Mapped[Id] = mapped_column(ForeignKey('podrole.id', ondelete='CASCADE'))
    applicant_id: Mapped[Id] = mapped_column(ForeignKey('user.id', ondelete='CASCADE'))
    quick_pitch: Mapped[str] = mapped_column(nullable=False)
    status: Mapped[str] = mapped_column(
        nullable=False, default='pending'
    )  # pending|shortlisted|accepted|declined|withdrawn

    created_at: Mapped[CreatedAt]
    updated_at: Mapped[UpdatedAt]

    __table_args__ = (
        UniqueConstraint('role_id', 'applicant_id', name='uq_application_role_applicant'),
        Index('ix_applications_role_id', 'role_id'),
        Index('ix_applications_applicant_id', 'applicant_id'),
        Index('ix_applications_status', 'status'),
    )


class PodMember(Base):
    """A member of a Pod team roster."""

    pod_id: Mapped[Id] = mapped_column(ForeignKey('pod.id', ondelete='CASCADE'))
    user_id: Mapped[Id] = mapped_column(ForeignKey('user.id', ondelete='CASCADE'))
    role_id: Mapped[Id | None] = mapped_column(ForeignKey('podrole.id', ondelete='SET NULL'), nullable=True)
    joined_at: Mapped[CreatedAt] = mapped_column(server_default=text('now()'), nullable=False)

    created_at: Mapped[CreatedAt]
    updated_at: Mapped[UpdatedAt]

    __table_args__ = (
        Index('ix_pod_members_pod_id', 'pod_id'),
        Index('ix_pod_members_user_id', 'user_id'),
    )
