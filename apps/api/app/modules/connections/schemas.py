"""Connections schemas - peer connect."""

from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, Field


class ConnectionCreate(BaseModel):
    peer_id: UUID


class ConnectionResponse(BaseModel):
    id: UUID
    user_id: UUID
    peer_id: UUID
    status: str  # pending|accepted|blocked
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class ConnectionAccept(BaseModel):
    status: str = Field(pattern="^(accepted|blocked)$")
