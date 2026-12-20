"""Auth data models."""

from typing import TYPE_CHECKING

from sqlalchemy import String
from sqlalchemy.dialects.postgresql import CITEXT
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.base import Base, CreatedAt, DeletedAt, UpdatedAt

if TYPE_CHECKING:
    from app.modules.pods.models import Pod
    from app.modules.profiles.models import Profile, UserSkill


class User(Base):
    """App user account. Launch market: Ethiopia (country required, city optional)."""

    email: Mapped[str] = mapped_column(CITEXT, unique=True, index=True, nullable=False)
    password_hash: Mapped[str] = mapped_column(String, nullable=False)
    country_code: Mapped[str] = mapped_column(String(2), nullable=False)
    city: Mapped[str | None] = mapped_column(String(100), nullable=True)
    is_active: Mapped[bool] = mapped_column(default=True, nullable=False)
    is_verified: Mapped[bool] = mapped_column(default=False, nullable=False)

    profile: Mapped['Profile'] = relationship(
        'Profile', back_populates='user', uselist=False, cascade='all, delete-orphan'
    )
    skills: Mapped[list['UserSkill']] = relationship(
        'UserSkill', back_populates='user', cascade='all, delete-orphan'
    )
    pods: Mapped[list['Pod']] = relationship(
        'Pod', back_populates='owner', cascade='all, delete-orphan'
    )

    created_at: Mapped[CreatedAt]
    updated_at: Mapped[UpdatedAt]
    deleted_at: Mapped[DeletedAt]
