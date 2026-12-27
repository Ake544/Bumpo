"""Pods data models."""

from typing import TYPE_CHECKING, Any

from sqlalchemy import CheckConstraint, ForeignKey, Index, String, text
from sqlalchemy.dialects.postgresql import ARRAY, JSONB, TSVECTOR
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.base import Base, CreatedAt, DeletedAt, Id, UpdatedAt

if TYPE_CHECKING:
    from app.modules.applications.models import Application, PodMember


class Pod(Base):
    """A project/idea with open roles."""

    owner_id: Mapped[Id] = mapped_column(ForeignKey('user.id', ondelete='CASCADE'))
    title: Mapped[str] = mapped_column(nullable=False)
    problem_summary: Mapped[str | None] = mapped_column(nullable=True)
    category: Mapped[str] = mapped_column(nullable=False)  # startup|creator|sprint
    status: Mapped[str] = mapped_column(
        nullable=False, default='draft'
    )  # draft|open|team_full|active|shipped|inactive|removed
    country_code: Mapped[str] = mapped_column(nullable=False)  # ET required
    city: Mapped[str | None] = mapped_column(nullable=True)
    is_remote: Mapped[bool] = mapped_column(default=False, nullable=False)
    region_scope: Mapped[str | None] = mapped_column(nullable=True)
    readiness_tags: Mapped[list[str]] = mapped_column(ARRAY(String), nullable=False, default=list)
    languages: Mapped[list[str]] = mapped_column(ARRAY(String), nullable=False, default=list)
    category_data: Mapped[dict[str, Any] | None] = mapped_column(JSONB, nullable=True)
    telegram_group_url: Mapped[str | None] = mapped_column(nullable=True)
    is_featured: Mapped[bool] = mapped_column(default=False, nullable=False)
    shipped_at: Mapped[CreatedAt | None] = mapped_column(nullable=True)
    last_activity_at: Mapped[CreatedAt] = mapped_column(
        server_default=text('now()'), nullable=False
    )
    embedding: Mapped[str | None] = mapped_column(String, nullable=True)
    embedding_model: Mapped[str | None] = mapped_column(nullable=True)
    embedding_version: Mapped[str | None] = mapped_column(nullable=True)
    search_tsv: Mapped[str | None] = mapped_column(TSVECTOR, nullable=True)

    created_at: Mapped[CreatedAt]
    updated_at: Mapped[UpdatedAt]
    deleted_at: Mapped[DeletedAt]

    __table_args__ = (
        Index('ix_pods_search_tsv_gin', 'search_tsv', postgresql_using='gin'),
        Index('ix_pods_status_country', 'status', 'country_code'),
        Index('ix_pods_owner_id', 'owner_id'),
        Index('ix_pods_deleted_at', 'deleted_at'),
    )


class PodRole(Base):
    """An open role within a Pod."""

    pod_id: Mapped[Id] = mapped_column(ForeignKey('pod.id', ondelete='CASCADE'))
    title: Mapped[str] = mapped_column(nullable=False)
    seats: Mapped[int] = mapped_column(nullable=False, default=1)
    seats_filled: Mapped[int] = mapped_column(nullable=False, default=0)
    compensation_type: Mapped[str | None] = mapped_column(
        nullable=True
    )  # equity|revenue_share|stipend|paid|volunteer
    hours_min: Mapped[int | None] = mapped_column(nullable=True)
    hours_max: Mapped[int | None] = mapped_column(nullable=True)
    screening_question: Mapped[str | None] = mapped_column(nullable=True)
    is_open: Mapped[bool] = mapped_column(default=True, nullable=False)

    created_at: Mapped[CreatedAt]
    updated_at: Mapped[UpdatedAt]

    __table_args__ = (
        CheckConstraint('seats_filled <= seats', name='chk_role_seats_filled_lte_seats'),
        Index('ix_pod_roles_pod_id', 'pod_id'),
        Index('ix_pod_roles_is_open', 'is_open'),
    )
