"""Applications service - business logic including atomic Accept transaction."""

from datetime import UTC, datetime
from typing import Any
from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.outbox import OutboxEvent
from app.modules.applications.models import Application, PodMember
from app.modules.auth.models import User
from app.modules.chat.models import Conversation, ConversationMember, Message
from app.modules.connections.models import DmUnlock
from app.modules.pods.models import Pod, PodRole


class Service:
    async def apply(
        self, session: AsyncSession, role_id: UUID, applicant_id: UUID, data: Any
    ) -> Application:
        """Apply to a role. Duplicate check + rate limit enforced by caller."""
        # Verify role exists and is open
        role_result = await session.execute(
            select(PodRole).where(PodRole.id == role_id, PodRole.is_open == True).with_for_update()  # noqa: E712
        )
        role = role_result.scalar_one_or_none()
        if not role:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail='Role not found or closed'
            )

        # Duplicate check
        existing = await session.execute(
            select(Application).where(
                Application.role_id == role_id,
                Application.applicant_id == applicant_id,
            )
        )
        if existing.scalar_one_or_none():
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail='You have already applied to this role',
            )

        application = Application(
            role_id=role_id,
            applicant_id=applicant_id,
            quick_pitch=data.quick_pitch,
            status='pending',
        )
        session.add(application)
        await session.commit()
        await session.refresh(application)
        return application

    async def list_applications(
        self, session: AsyncSession, pod_id: UUID, owner_id: UUID
    ) -> list[Application]:
        """List applications for a Pod (owner only)."""
        # Verify ownership
        pod_result = await session.execute(
            select(Pod).where(Pod.id == pod_id, Pod.owner_id == owner_id)
        )
        if not pod_result.scalar_one_or_none():
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail='Only the Pod owner can list applications',
            )

        result = await session.execute(
            select(Application)
            .join(PodRole, Application.role_id == PodRole.id)
            .where(PodRole.pod_id == pod_id)
            .order_by(Application.created_at.desc())
        )
        return list(result.scalars().all())

    async def shortlist(
        self, session: AsyncSession, application_id: UUID, owner_id: UUID
    ) -> Application:
        return await self._set_status(session, application_id, owner_id, 'shortlisted')

    async def decline(
        self, session: AsyncSession, application_id: UUID, owner_id: UUID
    ) -> Application:
        return await self._set_status(session, application_id, owner_id, 'declined')

    async def withdraw(
        self, session: AsyncSession, application_id: UUID, applicant_id: UUID
    ) -> Application:
        return await self._set_status(
            session, application_id, applicant_id, 'withdrawn', check_owner=False
        )

    async def _set_status(
        self,
        session: AsyncSession,
        application_id: UUID,
        user_id: UUID,
        new_status: str,
        check_owner: bool = True,
    ) -> Application:
        result = await session.execute(
            select(Application)
            .join(PodRole, Application.role_id == PodRole.id)
            .join(Pod, PodRole.pod_id == Pod.id)
            .where(Application.id == application_id)
        )
        app = result.scalar_one_or_none()
        if not app:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail='Application not found'
            )
        if check_owner and app.role.pod.owner_id != user_id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail='Only the Pod owner can shortlist or decline',
            )
        if not check_owner and app.applicant_id != user_id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail='Only the applicant can withdraw',
            )
        if app.status != 'pending':
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f'Application already {app.status}',
            )
        app.status = new_status
        await session.commit()
        await session.refresh(app)
        return app

    async def accept(self, session: AsyncSession, application_id: UUID) -> dict[str, Any]:
        """Accept an application as ONE atomic transaction.

        Locks the role row with FOR UPDATE, verifies seats, marks application
        accepted, inserts pod_member, increments seats_filled, closes role if
        full, sets Pod to team_full when no open roles remain, adds user to Pod
        conversation, inserts system message, creates dm_unlocks row, writes
        outbox events.
        """
        # Lock the application row
        app_result = await session.execute(
            select(Application).where(Application.id == application_id).with_for_update()
        )
        application = app_result.scalar_one_or_none()
        if not application:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail='Application not found'
            )
        if application.status != 'pending':
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f'Application already {application.status}',
            )

        # Lock the role row
        role_result = await session.execute(
            select(PodRole).where(PodRole.id == application.role_id).with_for_update()
        )
        role = role_result.scalar_one_or_none()
        if not role:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Role not found')
        if not role.is_open:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail='Role is closed')
        if role.seats_filled >= role.seats:
            raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail='Role is full')

        # Get the pod (locked via role relationship)
        pod_result = await session.execute(
            select(Pod).where(Pod.id == role.pod_id).with_for_update()
        )
        pod = pod_result.scalar_one_or_none()
        if not pod:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Pod not found')

        # Get applicant info for system message
        user_result = await session.execute(select(User).where(User.id == application.applicant_id))
        applicant = user_result.scalar_one_or_none()
        applicant_name = applicant.email.split('@')[0] if applicant else 'A builder'

        # 1. Mark application accepted
        application.status = 'accepted'

        # 2. Insert pod_member
        member = PodMember(
            pod_id=role.pod_id,
            user_id=application.applicant_id,
            role_id=role.id,
        )
        session.add(member)
        await session.flush()

        # 3. Increment seats_filled
        role.seats_filled += 1
        if role.seats_filled >= role.seats:
            role.is_open = False

        # 4. Check if all roles closed -> set Pod to team_full
        open_roles_result = await session.execute(
            select(func.count(PodRole.id)).where(
                PodRole.pod_id == pod.id,
                PodRole.is_open == True,  # noqa: E712
            )
        )
        open_role_count = open_roles_result.scalar() or 0
        if open_role_count == 0:
            pod.status = 'team_full'
            pod.last_activity_at = datetime.now(UTC)

        # 5. Get or create Pod group conversation
        conv_result = await session.execute(
            select(Conversation).where(Conversation.pod_id == pod.id)
        )
        conversation = conv_result.scalar_one_or_none()
        if not conversation:
            conversation = Conversation(
                pod_id=pod.id,
                type='pod',
                title=f'{pod.title} — team chat',
            )
            session.add(conversation)
            await session.flush()

        # 6. Add user to conversation
        session.add(
            ConversationMember(conversation_id=conversation.id, user_id=application.applicant_id)
        )

        # 7. Insert system message
        system_msg = Message(
            conversation_id=conversation.id,
            sender_id=application.applicant_id,
            kind='system',
            body=f'{applicant_name} joined the Pod as {role.title}!',
        )
        session.add(system_msg)

        # 8. Create dm_unlocks row (unlocked by pod owner)
        session.add(
            DmUnlock(
                conversation_id=conversation.id,
                user_id=application.applicant_id,
                unlocked_by=pod.owner_id,
            )
        )

        # 9. Write outbox events
        session.add(
            OutboxEvent(
                event_type='application.accepted',
                payload={
                    'application_id': str(application.id),
                    'role_id': str(role.id),
                    'pod_id': str(pod.id),
                    'applicant_id': str(application.applicant_id),
                },
            )
        )
        session.add(
            OutboxEvent(
                event_type='pod.member_added',
                payload={
                    'pod_id': str(pod.id),
                    'user_id': str(application.applicant_id),
                    'role_id': str(role.id),
                },
            )
        )

        await session.commit()

        return {
            'id': application.id,
            'application_id': application.id,
            'status': application.status,
            'pod_id': str(pod.id),
            'member_id': str(member.id),
            'role_id': str(role.id),
            'seats_filled': role.seats_filled,
            'role_is_open': role.is_open,
            'pod_status': pod.status,
        }
