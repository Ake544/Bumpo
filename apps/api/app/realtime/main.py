"""Realtime WebSocket server.

Separate process from the HTTP API. Clients connect over WebSocket, authenticate
with a JWT on the first frame, subscribe to a conversation, and exchange
real-time messages. Events fan out via Redis pub/sub so multiple realtime
processes can serve the same conversation.
"""

import asyncio
import json
import logging
from typing import Any
from uuid import UUID

import redis.asyncio as redis  # type: ignore[import-untyped]
from fastapi import FastAPI, WebSocket, WebSocketDisconnect, status
from sqlalchemy import select

from app.core.config import settings
from app.core.db import async_session
from app.core.security import decode_token
from app.modules.chat.models import Conversation, ConversationMember
from app.modules.connections.models import DmUnlock

app = FastAPI(title='Bumpo Realtime', version='0.1.0')

logger = logging.getLogger('realtime')

_redis: redis.Redis | None = None
_pubsub_task: asyncio.Task[None] | None = None


class ConnectionManager:
    def __init__(self) -> None:
        self.active: dict[str, list[WebSocket]] = {}

    async def connect(self, conversation_id: str, websocket: WebSocket) -> None:
        await websocket.accept()
        self.active.setdefault(conversation_id, []).append(websocket)

    def disconnect(self, conversation_id: str, websocket: WebSocket) -> None:
        conns = self.active.get(conversation_id, [])
        if websocket in conns:
            conns.remove(websocket)
        if not conns:
            self.active.pop(conversation_id, None)

    async def broadcast(self, conversation_id: str, message: dict[str, Any]) -> None:
        dead = []
        for ws in self.active.get(conversation_id, []):
            try:
                await ws.send_json(message)
            except Exception:
                dead.append(ws)
        for ws in dead:
            self.disconnect(conversation_id, ws)


manager = ConnectionManager()


@app.on_event('startup')
async def startup() -> None:
    global _redis, _pubsub_task  # noqa: PLW0603
    _redis = redis.from_url(settings.redis_url, decode_responses=True)
    _pubsub_task = asyncio.create_task(_subscribe())


@app.on_event('shutdown')
async def shutdown() -> None:
    if _pubsub_task:
        _pubsub_task.cancel()
    if _redis:
        await _redis.close()


async def _subscribe() -> None:
    assert _redis is not None
    pubsub = _redis.pubsub()
    await pubsub.subscribe('realtime:events')
    try:
        while True:
            msg = await pubsub.get_message(ignore_subscribe_messages=True, timeout=1.0)
            if msg is None:
                continue
            try:
                data = json.loads(msg['data'])
            except Exception:
                logger.warning('invalid pubsub message', extra={'raw': msg['data']})
                continue
            conversation_id = data.get('conversation_id')
            if conversation_id:
                await manager.broadcast(conversation_id, data)
    except asyncio.CancelledError:
        pass
    finally:
        await pubsub.close()


async def _publish_event(conversation_id: str, event: dict[str, Any]) -> None:
    assert _redis is not None
    await _redis.publish(
        'realtime:events', json.dumps({**event, 'conversation_id': conversation_id})
    )


async def _verify_conversation_access(conversation_id: str, user_id: str) -> bool:
    """Return True if the user may read/write the conversation.

    For DM conversations, a dm_unlocks row must exist. For Pod conversations,
    any member may join (owner/applicant accepted).
    """
    async with async_session() as session:
        result = await session.execute(
            select(Conversation).where(Conversation.id == UUID(conversation_id))
        )
        conv = result.scalar_one_or_none()
        if not conv:
            return False
        if conv.type == 'dm':
            result = await session.execute(
                select(DmUnlock).where(
                    DmUnlock.conversation_id == conv.id,
                    DmUnlock.user_id == UUID(user_id),
                )
            )
            return result.scalar_one_or_none() is not None
        # Pod conversation: check membership
        result = await session.execute(
            select(ConversationMember).where(
                ConversationMember.conversation_id == conv.id,
                ConversationMember.user_id == UUID(user_id),
            )
        )
        return result.scalar_one_or_none() is not None


@app.websocket('/ws/conversations/{conversation_id}')
async def conversation_ws(websocket: WebSocket, conversation_id: str) -> None:
    # First frame must carry the JWT token.
    await websocket.accept()
    try:
        first = await websocket.receive_text()
    except WebSocketDisconnect:
        return
    try:
        payload = json.loads(first)
        token = payload.get('token')
    except Exception:
        await websocket.close(code=status.WS_1008_POLICY_VIOLATION)
        return
    if not token:
        await websocket.close(code=status.WS_1008_POLICY_VIOLATION)
        return
    try:
        decoded = decode_token(token)
        user_id = decoded['sub']
    except Exception:
        await websocket.close(code=status.WS_1008_POLICY_VIOLATION)
        return

    if not await _verify_conversation_access(conversation_id, user_id):
        await websocket.close(code=status.WS_1008_POLICY_VIOLATION)
        return

    await manager.connect(conversation_id, websocket)
    try:
        while True:
            text = await websocket.receive_text()
            try:
                frame = json.loads(text)
            except Exception:
                continue
            kind = frame.get('kind', 'text')
            body = frame.get('body', '')
            client_msg_id = frame.get('client_msg_id')
            reply_to = frame.get('reply_to')

            event = {
                'type': 'chat.message',
                'conversation_id': conversation_id,
                'sender_id': user_id,
                'kind': kind,
                'body': body,
                'client_msg_id': client_msg_id,
                'reply_to': reply_to,
            }
            await manager.broadcast(conversation_id, event)
            await _publish_event(conversation_id, event)
    except WebSocketDisconnect:
        pass
    finally:
        manager.disconnect(conversation_id, websocket)
