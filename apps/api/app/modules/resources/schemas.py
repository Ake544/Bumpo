"""Resources schemas."""

from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, Field


class ResourceCreate(BaseModel):
    pod_id: UUID
    title: str = Field(min_length=1, max_length=200)
    url: str
    kind: str = Field(default="link")  # link|file|doc


class ResourceResponse(BaseModel):
    id: UUID
    pod_id: UUID
    title: str
    url: str
    kind: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
