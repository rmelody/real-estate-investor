from fastapi import APIRouter, Depends, HTTPException, Query
from typing import List

from app.schemas import PropertyCreate, PropertyUpdate, PropertyOut
from app.auth import get_current_user
from app.prisma import prisma

router = APIRouter()


@router.get("/", response_model=List[PropertyOut])
async def list_properties(
    status: str | None = Query(None),
    property_type: str | None = Query(None),
    search: str | None = Query(None),
    limit: int = Query(50, le=100),
    offset: int = 0,
    user_id: str = Depends(get_current_user),
):
    filters: dict = {"user": {"id": user_id}}
    if status:
        filters["status"] = status
    if property_type:
        filters["propertyType"] = property_type
    if search:
        filters["OR"] = [
            {"address": {"contains": search}},
            {"city": {"contains": search}},
            {"notes": {"contains": search}},
        ]
    items = await prisma.property.find_many(
        where=filters,
        order={"updatedAt": "desc"},
        skip=offset,
        take=limit,
    )
    return items


@router.get("/{property_id}", response_model=PropertyOut)
async def get_property(
    property_id: str,
    user_id: str = Depends(get_current_user),
):
    prop = await prisma.property.find_first(
        where={"id": property_id, "user": {"id": user_id}},
    )
    if not prop:
        raise HTTPException(status_code=404, detail="Property not found")
    return prop


@router.post("/", response_model=PropertyOut, status_code=201)
async def create_property(
    data: PropertyCreate,
    user_id: str = Depends(get_current_user),
):
    payload = data.model_dump()
    payload["userId"] = user_id
    prop = await prisma.property.create(data=payload)
    return prop


@router.patch("/{property_id}", response_model=PropertyOut)
async def update_property(
    property_id: str,
    data: PropertyUpdate,
    user_id: str = Depends(get_current_user),
):
    existing = await prisma.property.find_first(
        where={"id": property_id, "user": {"id": user_id}},
    )
    if not existing:
        raise HTTPException(status_code=404, detail="Property not found")

    payload = data.model_dump(exclude_unset=True)
    prop = await prisma.property.update(
        where={"id": property_id},
        data=payload,
    )
    return prop


@router.delete("/{property_id}", status_code=204)
async def delete_property(
    property_id: str,
    user_id: str = Depends(get_current_user),
):
    existing = await prisma.property.find_first(
        where={"id": property_id, "user": {"id": user_id}},
    )
    if not existing:
        raise HTTPException(status_code=404, detail="Property not found")

    await prisma.property.delete(where={"id": property_id})