"""Resources router - thin HTTP layer."""

from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db
from app.core.security import decode_token
from app.modules.resources.schemas import ResourceCreate, ResourceResponse
from app.modules.resources.service import Service

router = APIRouter(prefix="/v1/resources", tags=["resources"])


def get_service() -> Service:
    return Service()


def _current_user(authorization: str | None) -> UUID:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Missing bearer token"
        )
    token = authorization.split(" ", 1)[1]
    try:
        return UUID(decode_token(token)["sub"])
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid access token"
        ) from None


@router.post("", response_model=ResourceResponse, status_code=status.HTTP_201_CREATED)
async def create_resource(
    data: ResourceCreate,
    authorization: str | None = None,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
) -> ResourceResponse:
    _current_user(authorization)
    res = await svc.create(session, data)
    return ResourceResponse.model_validate(res)


@router.get("/pods/{pod_id}", response_model=list[ResourceResponse])
async def list_resources(
    pod_id: UUID,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
) -> list[ResourceResponse]:
    res = await svc.list_for_pod(session, pod_id)
    return [ResourceResponse.model_validate(r) for r in res]


@router.delete("/{resource_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_resource(
    resource_id: UUID,
    authorization: str | None = None,
    session: AsyncSession = Depends(get_db),
    svc: Service = Depends(get_service),
) -> None:
    _current_user(authorization)
    await svc.delete(session, resource_id)
