"""Chat service - realtime message handling."""

from typing import Any
from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy import desc, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.redis import get_redis
from app.modules.chat.models import Conversation, ConversationMember, Message
from app.modules.connections.models import DmUnlock


class Service:
    async def get_messages(
        self,
        session: AsyncSession,
        conversation_id: UUID,
        user_id: UUID,
        limit: int = 50,
        cursor: str | None = None,
    ) -> dict[str, Any]:
        """Return messages with cursor pagination (newest first)."""
        # Verify access
        conv = await session.get(Conversation, conversation_id)
        if not conv:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail='Conversation not found'
            )
        if conv.type == 'dm':
            dm_result = await session.execute(
                select(DmUnlock).where(
                    DmUnlock.conversation_id == conv.id,
                    DmUnlock.user_id == user_id,
                )
            )
            if not dm_result.scalar_one_or_none():
                raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail='DM not unlocked')
        else:
            member_result = await session.execute(
                select(ConversationMember).where(
                    ConversationMember.conversation_id == conv.id,
                    ConversationMember.user_id == user_id,
                )
            )
            if not member_result.scalar_one_or_none():
                raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail='Not a member')

        q = select(Message).where(Message.conversation_id == conv.id)
        if cursor:
            try:
                cursor_uuid = UUID(cursor)
            except Exception:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST, detail='Invalid cursor'
                ) from None
            q = q.where(Message.id < cursor_uuid)
        q = q.order_by(desc(Message.created_at)).limit(limit + 1)
        result = await session.execute(q)
        rows: list[Message] = list(result.scalars().all())
        has_more = len(rows) > limit
        rows = rows[:limit]
        next_cursor = str(rows[-1].id) if has_more and rows else None
        return {
            'messages': [
                {
                    'id': str(m.id),
                    'sender_id': str(m.sender_id),
                    'kind': m.kind,
                    'body': m.body,
                    'client_msg_id': m.client_msg_id,
                    'reply_to': str(m.reply_to) if m.reply_to else None,
                    'pinned': m.pinned,
                    'created_at': m.created_at.isoformat() if m.created_at else None,
                }
                for m in rows
            ],
            'next_cursor': next_cursor,
            'has_more': has_more,
        }

    async def send_message(  # noqa: PLR0913, PLR0917
        self,
        session: AsyncSession,
        conversation_id: UUID,
        sender_id: UUID,
        kind: str,
        body: str,
        client_msg_id: str | None,
        reply_to: str | None,
    ) -> dict[str, Any]:
        """Send a message with client_msg_id idempotency."""
        conv = await session.get(Conversation, conversation_id)
        if not conv:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail='Conversation not found'
            )
        if conv.type == 'dm':
            dm_result = await session.execute(
                select(DmUnlock).where(
                    DmUnlock.conversation_id == conv.id,
                    DmUnlock.user_id == sender_id,
                )
            )
            if not dm_result.scalar_one_or_none():
                raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail='DM not unlocked')

        # Idempotency: if client_msg_id already used, return existing message
        if client_msg_id:
            result = await session.execute(
                select(Message).where(
                    Message.conversation_id == conv.id,
                    Message.client_msg_id == client_msg_id,
                )
            )
            existing: Message | None = result.scalar_one_or_none()
            if existing:
                return {
                    'id': str(existing.id),
                    'sender_id': str(existing.sender_id),
                    'kind': existing.kind,
                    'body': existing.body,
                    'client_msg_id': existing.client_msg_id,
                    'reply_to': str(existing.reply_to) if existing.reply_to else None,
                    'pinned': existing.pinned,
                    'created_at': existing.created_at.isoformat() if existing.created_at else None,
                }

        reply_to_uuid = None
        if reply_to:
            try:
                reply_to_uuid = UUID(reply_to)
            except Exception:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail='Invalid reply_to',
                ) from None

        msg = Message(
            conversation_id=conv.id,
            sender_id=sender_id,
            client_msg_id=client_msg_id,
            kind=kind,
            body=body,
            reply_to=reply_to_uuid,
        )
        session.add(msg)
        await session.commit()
        await session.refresh(msg)

        # Broadcast via Redis pub/sub
        try:
            r = await get_redis()
            await r.publish(
                'realtime:events',
                __import__('json').dumps(
                    {
                        'type': 'chat.message',
                        'conversation_id': str(conv.id),
                        'sender_id': str(sender_id),
                        'kind': kind,
                        'body': body,
                        'client_msg_id': client_msg_id,
                        'reply_to': reply_to,
                        'id': str(msg.id),
                    }
                ),
            )
        except Exception:
            pass

        return {
            'id': str(msg.id),
            'sender_id': str(msg.sender_id),
            'kind': msg.kind,
            'body': msg.body,
            'client_msg_id': msg.client_msg_id,
            'reply_to': str(msg.reply_to) if msg.reply_to else None,
            'pinned': msg.pinned,
            'created_at': msg.created_at.isoformat() if msg.created_at else None,
        }
