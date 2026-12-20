"""Applications data models."""

from typing import TYPE_CHECKING

from sqlalchemy import Index, UniqueConstraint, text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.base import Base, CreatedAt, Id, UpdatedAt

if TYPE_CHECKING:
    from app.modules.pods.models import PodRole


class Application(Base):
    """A builder's application to a Pod role."""

    role_id: Mapped[Id]
    applicant_id: Mapped[Id]
    quick_pitch: Mapped[str] = mapped_column(nullable=False)
    status: Mapped[str] = mapped_column(
        nullable=False, default='pending'
    )  # pending|shortlisted|accepted|declined|withdrawn

    role: Mapped['PodRole'] = relationship('PodRole', back_populates='applications')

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

    pod_id: Mapped[Id]
    user_id: Mapped[Id]
    role_id: Mapped[Id | None] = mapped_column(nullable=True)
    joined_at: Mapped[CreatedAt] = mapped_column(server_default=text('now()'), nullable=False)

    pod = relationship('Pod', back_populates='members')

    created_at: Mapped[CreatedAt]
    updated_at: Mapped[UpdatedAt]

    __table_args__ = (
        Index('ix_pod_members_pod_id', 'pod_id'),
        Index('ix_pod_members_user_id', 'user_id'),
    )
