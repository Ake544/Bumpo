"""Profiles service - business logic including embedding."""

from typing import Any
from uuid import UUID

from app.core.embeddings import embedding_service
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.modules.profiles.models import Profile, Skill, UserSkill


class Service:
    async def embed_profile(self, session: AsyncSession, profile_id: UUID) -> None:
        """Build canonical text for a profile, embed, store vector + model/version."""
        result = await session.execute(select(Profile).where(Profile.id == profile_id))
        profile = result.scalar_one_or_none()
        if not profile:
            return

        # Build canonical text from profile fields + skills + languages
        parts = [profile.display_name or '']
        if profile.bio:
            parts.append(profile.bio)
        if profile.location:
            parts.append(f'location: {profile.location}')
        if profile.languages:
            parts.append(f'languages: {", ".join(profile.languages)}')

        # Skills
        skill_result = await session.execute(
            select(UserSkill, Skill)
            .join(Skill, UserSkill.skill_id == Skill.id)
            .where(UserSkill.profile_id == profile_id)
        )
        for us, sk in skill_result.all():
            parts.append(f'skill: {sk.name} ({us.level})')

        canonical = ' | '.join(p for p in parts if p)

        provider = embedding_service()
        vector = await provider.embed_text(canonical)

        profile.embedding = vector
        profile.embedding_model = provider.model
        profile.embedding_version = provider.version

    async def get_profile(self, session: AsyncSession, profile_id: UUID) -> Any:
        result = await session.execute(select(Profile).where(Profile.id == profile_id))
        return result.scalar_one_or_none()
