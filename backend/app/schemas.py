from decimal import Decimal
from pydantic import BaseModel, BeforeValidator, Field


def to_float(v):
    if isinstance(v, Decimal):
        return float(v)
    return v


Floatish = BeforeValidator(to_float)


class PropertyCreate(BaseModel):
    address: str
    city: str
    state: str
    zipCode: str
    propertyType: str
    status: str
    beds: int | None = None
    baths: float | None = None
    sqft: int | None = None
    yearBuilt: int | None = None
    purchasePrice: float | None = None
    purchaseDate: str | None = None
    currentValue: float | None = None
    notes: str | None = None
    etag: str | None = None
    photos: dict | None = None


class PropertyUpdate(BaseModel):
    address: str | None = None
    city: str | None = None
    state: str | None = None
    zipCode: str | None = None
    propertyType: str | None = None
    status: str | None = None
    beds: int | None = None
    baths: float | None = None
    sqft: int | None = None
    yearBuilt: int | None = None
    purchasePrice: float | None = None
    purchaseDate: str | None = None
    currentValue: float | None = None
    notes: str | None = None
    etag: str | None = None
    photos: dict | None = None


class PropertyOut(BaseModel):
    id: str
    userId: str
    address: str
    city: str
    state: str
    zipCode: str
    propertyType: str
    status: str
    beds: int | None
    baths: Floatish | None
    sqft: int | None
    yearBuilt: int | None
    purchasePrice: Floatish | None
    purchaseDate: str | None
    currentValue: Floatish | None
    notes: str | None
    etag: str | None
    photos: dict | None
    createdAt: str
    updatedAt: str

    model_config = {"from_attributes": True}


class PaginatedProperties(BaseModel):
    items: list[PropertyOut]
    total: int
    page: int
    pageSize: int


class FavoriteCreate(BaseModel):
    propertyId: str


class FavoriteOut(BaseModel):
    id: str
    userId: str
    propertyId: str
    createdAt: str

    model_config = {"from_attributes": True}


class PaginatedFavorites(BaseModel):
    items: list[FavoriteOut]
    total: int
    page: int
    pageSize: int
