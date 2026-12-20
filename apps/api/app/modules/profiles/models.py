"""Profiles data models."""

from typing import TYPE_CHECKING

from sqlalchemy import String
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.base import Base, CreatedAt, DeletedAt, Id, UpdatedAt, Vector1024

if TYPE_CHECKING:
    from app.modules.auth.models import User


class Profile(Base):
    """Builder profile with skills, proof-of-work links, and an embedding."""

    user_id: Mapped[Id]
    display_name: Mapped[str] = mapped_column(nullable=False)
    bio: Mapped[str | None] = mapped_column(nullable=True)
    avatar_url: Mapped[str | None] = mapped_column(nullable=True)
    embedding: Mapped[Vector1024]
    embedding_model: Mapped[str | None] = mapped_column(nullable=True)
    embedding_version: Mapped[str | None] = mapped_column(nullable=True)
    location: Mapped[str | None] = mapped_column(nullable=True)
    languages: Mapped[list[str]] = mapped_column(JSONB, nullable=False, default=list)
    is_available: Mapped[bool] = mapped_column(default=True, nullable=False)

    user: Mapped['User'] = relationship('User', back_populates='profile', uselist=False)
    user_skills: Mapped[list['UserSkill']] = relationship(
        'UserSkill', back_populates='profile', cascade='all, delete-orphan'
    )
    proof_links: Mapped[list['ProofLink']] = relationship(
        'ProofLink', back_populates='profile', cascade='all, delete-orphan'
    )

    created_at: Mapped[CreatedAt]
    updated_at: Mapped[UpdatedAt]
    deleted_at: Mapped[DeletedAt]


class Skill(Base):
    """A builder skill (e.g. Python, UI design, carpentry)."""

    name: Mapped[str] = mapped_column(String(100), unique=True, index=True, nullable=False)
    category: Mapped[str | None] = mapped_column(String(100), nullable=True)

    user_skills: Mapped[list['UserSkill']] = relationship(
        'UserSkill', back_populates='skill', cascade='all, delete-orphan'
    )

    created_at: Mapped[CreatedAt]
    updated_at: Mapped[UpdatedAt]


class UserSkill(Base):
    """Join table: profile + skill with proficiency level."""

    profile_id: Mapped[Id]
    skill_id: Mapped[Id]
    level: Mapped[str] = mapped_column(String(20), nullable=False)  # beginner|intermediate|advanced

    profile: Mapped[Profile] = relationship('Profile', back_populates='user_skills')
    skill: Mapped[Skill] = relationship('Skill', back_populates='user_skills')

    created_at: Mapped[CreatedAt]
    updated_at: Mapped[UpdatedAt]


class ProofLink(Base):
    """Proof-of-work link on a profile (GitHub, portfolio, etc.)."""

    profile_id: Mapped[Id]
    url: Mapped[str] = mapped_column(nullable=False)
    platform: Mapped[str | None] = mapped_column(String(50), nullable=True)
    verified: Mapped[bool] = mapped_column(default=False, nullable=False)

    profile: Mapped[Profile] = relationship('Profile', back_populates='proof_links')

    created_at: Mapped[CreatedAt]
    updated_at: Mapped[UpdatedAt]
    deleted_at: Mapped[DeletedAt]
