"""Applications Pydantic schemas."""

from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, Field


class ApplicationCreate(BaseModel):
    role_id: UUID
    quick_pitch: str = Field(min_length=10, max_length=3000)


class ApplicationResponse(BaseModel):
    id: UUID
    role_id: UUID
    applicant_id: UUID
    quick_pitch: str
    status: str  # pending|shortlisted|accepted|declined|withdrawn
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class ApplicationAccept(BaseModel):
    """Response for accepting an application."""

    id: UUID
    application_id: UUID
    status: str
    pod_id: UUID
    member_id: UUID
    role_id: UUID
    seats_filled: int
    role_is_open: bool
    pod_status: str

    class Config:
        from_attributes = True


class ApplicationShortlist(BaseModel):
    status: str = Field(pattern='^(shortlisted|declined|withdrawn)$')
