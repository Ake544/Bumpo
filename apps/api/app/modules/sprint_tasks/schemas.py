"""Sprint tasks schemas."""

from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, Field


class SprintTaskCreate(BaseModel):
    pod_id: UUID
    title: str = Field(min_length=1, max_length=200)
    status: str = Field(default="todo", pattern="^(todo|in_progress|done)$")
    assignee_id: UUID | None = None


class SprintTaskResponse(BaseModel):
    id: UUID
    pod_id: UUID
    title: str
    status: str
    assignee_id: UUID | None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class SprintTaskUpdate(BaseModel):
    title: str | None = None
    status: str | None = Field(default=None, pattern="^(todo|in_progress|done)$")
    assignee_id: UUID | None = None
