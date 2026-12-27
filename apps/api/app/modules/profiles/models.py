"""Profiles data models."""

from typing import TYPE_CHECKING

from sqlalchemy import ForeignKey, String
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.base import Base, CreatedAt, DeletedAt, Id, UpdatedAt

if TYPE_CHECKING:
    from app.modules.auth.models import User


class Profile(Base):
    """Builder profile with skills, proof-of-work links, and an embedding."""

    user_id: Mapped[Id] = mapped_column(ForeignKey('user.id', ondelete='CASCADE'))
    display_name: Mapped[str] = mapped_column(nullable=False)
    bio: Mapped[str | None] = mapped_column(nullable=True)
    avatar_url: Mapped[str | None] = mapped_column(nullable=True)
    embedding: Mapped[str | None] = mapped_column(String, nullable=True)
    embedding_model: Mapped[str | None] = mapped_column(nullable=True)
    embedding_version: Mapped[str | None] = mapped_column(nullable=True)
    location: Mapped[str | None] = mapped_column(nullable=True)
    languages: Mapped[list[str]] = mapped_column(JSONB, nullable=False, default=list)
    is_available: Mapped[bool] = mapped_column(default=True, nullable=False)

    created_at: Mapped[CreatedAt]
    updated_at: Mapped[UpdatedAt]
    deleted_at: Mapped[DeletedAt]


class Skill(Base):
    """A builder skill (e.g. Python, UI design, carpentry)."""

    name: Mapped[str] = mapped_column(String(100), unique=True, index=True, nullable=False)
    category: Mapped[str | None] = mapped_column(String(100), nullable=True)

    created_at: Mapped[CreatedAt]
    updated_at: Mapped[UpdatedAt]


class UserSkill(Base):
    """Join table: profile + skill with proficiency level."""

    profile_id: Mapped[Id] = mapped_column(ForeignKey('user.id', ondelete='CASCADE'))
    skill_id: Mapped[Id] = mapped_column(ForeignKey('skill.id', ondelete='CASCADE'))
    level: Mapped[str] = mapped_column(String(20), nullable=False)  # beginner|intermediate|advanced

    created_at: Mapped[CreatedAt]
    updated_at: Mapped[UpdatedAt]


class ProofLink(Base):
    """Proof-of-work link on a profile (GitHub, portfolio, etc.)."""

    profile_id: Mapped[Id] = mapped_column(ForeignKey('user.id', ondelete='CASCADE'))
    url: Mapped[str] = mapped_column(nullable=False)
    platform: Mapped[str | None] = mapped_column(String(50), nullable=True)
    verified: Mapped[bool] = mapped_column(default=False, nullable=False)

    created_at: Mapped[CreatedAt]
    updated_at: Mapped[UpdatedAt]
    deleted_at: Mapped[DeletedAt]
