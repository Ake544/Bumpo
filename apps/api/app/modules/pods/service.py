"""Pods service - business logic."""

from datetime import UTC, datetime
from typing import Any
from uuid import UUID

from app.core.embeddings import embedding_service
from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.outbox import OutboxEvent
from app.modules.chat.models import Conversation, ConversationMember
from app.modules.pods.models import Pod, PodRole


class Service:
    async def create_draft(self, session: AsyncSession, owner_id: UUID, data: Any) -> Pod:
        """Create a draft Pod."""
        pod = Pod(
            owner_id=owner_id,
            title=data.title,
            problem_summary=data.problem_summary,
            category=data.category,
            status='draft',
            country_code=data.country_code,
            city=data.city,
            is_remote=data.is_remote,
            region_scope=data.region_scope,
            readiness_tags=data.readiness_tags,
            languages=data.languages,
            category_data=data.category_data,
            telegram_group_url=data.telegram_group_url,
        )
        session.add(pod)
        await session.flush()

        for role_in in data.roles:
            role = PodRole(
                pod_id=pod.id,
                title=role_in.title,
                seats=role_in.seats,
                compensation_type=role_in.compensation_type,
                hours_min=role_in.hours_min,
                hours_max=role_in.hours_max,
                screening_question=role_in.screening_question,
            )
            session.add(role)

        await session.commit()
        await session.refresh(pod)
        return pod

    async def publish(self, session: AsyncSession, pod_id: UUID, data: Any) -> Pod:
        """Publish a draft Pod with the 3-field gate.

        Gate: problem summary present, at least one open role, first 14-day deliverable.
        Creates the Pod group conversation and writes a pod.published outbox event.
        """
        result = await session.execute(
            select(Pod).where(Pod.id == pod_id, Pod.deleted_at.is_(None)).with_for_update()
        )
        pod = result.scalar_one_or_none()
        if not pod:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Pod not found')
        if pod.status != 'draft':
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail='Only draft Pods can be published',
            )

        # 3-field gate
        if not pod.problem_summary or not pod.problem_summary.strip():
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail='Problem summary is required to publish',
            )
        role_result = await session.execute(
            select(PodRole).where(PodRole.pod_id == pod_id, PodRole.is_open == True)  # noqa: E712
        )
        open_roles = role_result.scalars().all()
        if not open_roles:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail='At least one open role is required to publish',
            )
        if not data.first_deliverable or not data.first_deliverable.strip():
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail='First 14-day deliverable is required to publish',
            )

        pod.status = 'open'
        pod.last_activity_at = datetime.now(UTC)

        # Create Pod group conversation
        conversation = Conversation(
            pod_id=pod.id,
            type='pod',
            title=f'{pod.title} — team chat',
        )
        session.add(conversation)
        await session.flush()

        # Add owner to conversation
        session.add(ConversationMember(conversation_id=conversation.id, user_id=pod.owner_id))

        # Outbox event
        session.add(
            OutboxEvent(
                event_type='pod.published',
                payload={
                    'pod_id': str(pod.id),
                    'owner_id': str(pod.owner_id),
                    'conversation_id': str(conversation.id),
                },
            )
        )

        await session.commit()
        await session.refresh(pod)
        return pod

    async def get_pod(self, session: AsyncSession, pod_id: UUID) -> Pod | None:
        result = await session.execute(
            select(Pod).where(Pod.id == pod_id, Pod.deleted_at.is_(None))
        )
        return result.scalar_one_or_none()

    async def list_own_pods(self, session: AsyncSession, owner_id: UUID) -> list[Pod]:
        result = await session.execute(
            select(Pod)
            .where(Pod.owner_id == owner_id, Pod.deleted_at.is_(None))
            .order_by(Pod.created_at.desc())
        )
        return list(result.scalars().all())

    async def embed_pod(self, session: AsyncSession, pod_id: UUID) -> None:
        """Build canonical text for a Pod, embed, store vector + model/version."""
        result = await session.execute(select(Pod).where(Pod.id == pod_id))
        pod = result.scalar_one_or_none()
        if not pod:
            return

        parts = [pod.title or '']
        if pod.problem_summary:
            parts.append(pod.problem_summary)
        if pod.category:
            parts.append(f'category: {pod.category}')
        if pod.readiness_tags:
            parts.append(f'tags: {", ".join(pod.readiness_tags)}')
        if pod.languages:
            parts.append(f'languages: {", ".join(pod.languages)}')
        if pod.city:
            parts.append(f'city: {pod.city}')
        if pod.country_code:
            parts.append(f'country: {pod.country_code}')

        canonical = ' | '.join(p for p in parts if p)

        provider = embedding_service()
        vector = await provider.embed_text(canonical)

        pod.embedding = vector
        pod.embedding_model = provider.model
        pod.embedding_version = provider.version
