"""Endorsements schemas."""

from datetime import datetime
from uuid import UUID

from pydantic import BaseModel


class EndorsementCreate(BaseModel):
    pod_id: UUID
    endorsee_id: UUID


class EndorsementResponse(BaseModel):
    id: UUID
    pod_id: UUID
    endorser_id: UUID
    endorsee_id: UUID
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
