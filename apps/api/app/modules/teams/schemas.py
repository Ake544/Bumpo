"""Teams schemas."""

from datetime import datetime
from uuid import UUID

from pydantic import BaseModel


class TeamCreate(BaseModel):
    pod_id: UUID
    name: str


class TeamResponse(BaseModel):
    id: UUID
    pod_id: UUID
    name: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
