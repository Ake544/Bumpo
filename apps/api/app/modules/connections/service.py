"""Connections service - peer connect business logic."""

from typing import Any
from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy import and_, or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.modules.connections.models import Connection


class Service:
    async def connect(
        self, session: AsyncSession, user_id: UUID, data: Any
    ) -> Connection:
        """Send a peer connection request."""
        peer_id = data.peer_id
        if peer_id == user_id:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Cannot connect to yourself",
            )

        existing = await session.execute(
            select(Connection).where(
                or_(
                    and_(Connection.user_id == user_id, Connection.peer_id == peer_id),
                    and_(Connection.user_id == peer_id, Connection.peer_id == user_id),
                )
            )
        )
        if existing.scalar_one_or_none():
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Connection already exists",
            )

        conn = Connection(user_id=user_id, peer_id=peer_id, status="pending")
        session.add(conn)
        await session.commit()
        await session.refresh(conn)
        return conn

    async def list_connections(
        self, session: AsyncSession, user_id: UUID, status: str | None = None
    ) -> list[Connection]:
        q = select(Connection).where(
            or_(Connection.user_id == user_id, Connection.peer_id == user_id)
        )
        if status:
            q = q.where(Connection.status == status)
        result = await session.execute(q)
        return list(result.scalars().all())

    async def accept(
        self, session: AsyncSession, connection_id: UUID, user_id: UUID
    ) -> Connection:
        result = await session.execute(
            select(Connection).where(Connection.id == connection_id)
        )
        conn = result.scalar_one_or_none()
        if not conn:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail="Connection not found"
            )
        if conn.peer_id != user_id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Only the peer can accept",
            )
        conn.status = "accepted"
        await session.commit()
        await session.refresh(conn)
        return conn

    async def decline(
        self, session: AsyncSession, connection_id: UUID, user_id: UUID
    ) -> Connection:
        return await self._set_status(session, connection_id, user_id, "blocked")

    async def _set_status(
        self, session: AsyncSession, connection_id: UUID, user_id: UUID, new_status: str
    ) -> Connection:
        result = await session.execute(
            select(Connection).where(Connection.id == connection_id)
        )
        conn = result.scalar_one_or_none()
        if not conn:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail="Connection not found"
            )
        if conn.peer_id != user_id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Only the peer can decline",
            )
        conn.status = new_status
        await session.commit()
        await session.refresh(conn)
        return conn
