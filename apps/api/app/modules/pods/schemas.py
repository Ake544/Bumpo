"""Pods Pydantic schemas."""

from datetime import datetime
from typing import Any
from uuid import UUID

from pydantic import BaseModel, Field


class PodRoleBase(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    seats: int = Field(default=1, ge=1)
    compensation_type: str | None = None  # equity|revenue_share|stipend|paid|volunteer
    hours_min: int | None = Field(default=None, ge=1)
    hours_max: int | None = Field(default=None, ge=1)
    screening_question: str | None = Field(default=None, max_length=1000)


class PodRoleCreate(PodRoleBase):
    pass


class PodRoleResponse(PodRoleBase):
    id: UUID
    pod_id: UUID
    seats_filled: int
    is_open: bool
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class PodBase(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    problem_summary: str | None = Field(default=None, max_length=5000)
    category: str = Field(min_length=1, max_length=50)  # startup|creator|sprint
    country_code: str = Field(min_length=2, max_length=2)
    city: str | None = Field(default=None, max_length=100)
    is_remote: bool = False
    region_scope: str | None = None
    readiness_tags: list[str] = Field(default_factory=list)
    languages: list[str] = Field(default_factory=list)
    category_data: dict[str, Any] | None = None
    telegram_group_url: str | None = None


class PodCreate(PodBase):
    roles: list[PodRoleCreate] = Field(default_factory=list)


class PodPublish(BaseModel):
    """Publish gate: problem summary, 1+ open role, first 14-day deliverable."""

    first_deliverable: str = Field(min_length=1, max_length=1000)


class PodResponse(PodBase):
    id: UUID
    owner_id: UUID
    status: str
    seats_total: int
    seats_filled: int
    is_featured: bool
    shipped_at: datetime | None
    last_activity_at: datetime
    created_at: datetime
    updated_at: datetime
    roles: list[PodRoleResponse] = Field(default_factory=list)

    class Config:
        from_attributes = True


class PodListResponse(BaseModel):
    id: UUID
    title: str
    category: str
    status: str
    country_code: str
    city: str | None
    roles_open: int
    created_at: datetime

    class Config:
        from_attributes = True
