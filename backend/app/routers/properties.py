from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from uuid import UUID
from typing import List

from app.database import get_db
from app.models import Property
from app.schemas import PropertyCreate, PropertyUpdate, PropertyOut
from app.auth import get_current_user

router = APIRouter()


@router.get("/", response_model=List[PropertyOut])
async def list_properties(
    status: str | None = Query(None),
    property_type: str | None = Query(None),
    search: str | None = Query(None),
    limit: int = Query(50, le=100),
    offset: int = 0,
    db: AsyncSession = Depends(get_db),
    user_id: str = Depends(get_current_user),
):
    q = select(Property).where(Property.user_id == user_id)
    if status:
        q = q.where(Property.status == status)
    if property_type:
        q = q.where(Property.property_type == property_type)
    if search:
        q = q.where(
            Property.address.ilike(f"%{search}%")
            | Property.city.ilike(f"%{search}%")
            | Property.notes.ilike(f"%{search}%")
        )
    q = q.order_by(Property.updated_at.desc()).offset(offset).limit(limit)
    result = await db.execute(q)
    return result.scalars().all()


@router.get("/{property_id}", response_model=PropertyOut)
async def get_property(
    property_id: UUID,
    db: AsyncSession = Depends(get_db),
    user_id: str = Depends(get_current_user),
):
    result = await db.execute(
        select(Property).where(Property.id == property_id, Property.user_id == user_id)
    )
    prop = result.scalar_one_or_none()
    if not prop:
        raise HTTPException(status_code=404, detail="Property not found")
    return prop


@router.post("/", response_model=PropertyOut, status_code=201)
async def create_property(
    data: PropertyCreate,
    db: AsyncSession = Depends(get_db),
    user_id: str = Depends(get_current_user),
):
    prop = Property(**data.model_dump(), user_id=user_id)
    db.add(prop)
    await db.commit()
    await db.refresh(prop)
    return prop


@router.patch("/{property_id}", response_model=PropertyOut)
async def update_property(
    property_id: UUID,
    data: PropertyUpdate,
    db: AsyncSession = Depends(get_db),
    user_id: str = Depends(get_current_user),
):
    result = await db.execute(
        select(Property).where(Property.id == property_id, Property.user_id == user_id)
    )
    prop = result.scalar_one_or_none()
    if not prop:
        raise HTTPException(status_code=404, detail="Property not found")

    for key, val in data.model_dump(exclude_unset=True).items():
        setattr(prop, key, val)

    await db.commit()
    await db.refresh(prop)
    return prop


@router.delete("/{property_id}", status_code=204)
async def delete_property(
    property_id: UUID,
    db: AsyncSession = Depends(get_db),
    user_id: str = Depends(get_current_user),
):
    result = await db.execute(
        select(Property).where(Property.id == property_id, Property.user_id == user_id)
    )
    prop = result.scalar_one_or_none()
    if not prop:
        raise HTTPException(status_code=404, detail="Property not found")

    await db.delete(prop)
    await db.commit()