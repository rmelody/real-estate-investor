from pydantic import BaseModel
from datetime import datetime
from uuid import UUID
from app.models import PropertyStatus, PropertyType, DealStage


# ---------- Property ----------
class PropertyCreate(BaseModel):
    address: str
    city: str
    state: str
    zip_code: str
    property_type: PropertyType = PropertyType.single_family
    status: PropertyStatus = PropertyStatus.lead
    beds: int | None = None
    baths: float | None = None
    sqft: int | None = None
    year_built: int | None = None
    purchase_price: float | None = None
    purchase_date: datetime | None = None
    current_value: float | None = None
    notes: str | None = None


class PropertyUpdate(BaseModel):
    address: str | None = None
    city: str | None = None
    state: str | None = None
    zip_code: str | None = None
    property_type: PropertyType | None = None
    status: PropertyStatus | None = None
    beds: int | None = None
    baths: float | None = None
    sqft: int | None = None
    year_built: int | None = None
    purchase_price: float | None = None
    purchase_date: datetime | None = None
    current_value: float | None = None
    notes: str | None = None


class PropertyOut(BaseModel):
    id: UUID
    address: str
    city: str
    state: str
    zip_code: str
    property_type: PropertyType
    status: PropertyStatus
    beds: int | None
    baths: float | None
    sqft: int | None
    year_built: int | None
    purchase_price: float | None
    purchase_date: datetime | None
    current_value: float | None
    notes: str | None
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


# ---------- Deal ----------
class DealCreate(BaseModel):
    property_id: UUID
    stage: DealStage = DealStage.lead
    asking_price: float | None = None
    offer_price: float | None = None
    final_price: float | None = None
    contact_name: str | None = None
    contact_phone: str | None = None
    contact_email: str | None = None
    notes: str | None = None
    next_action: str | None = None
    next_action_date: datetime | None = None


class DealOut(BaseModel):
    id: UUID
    property_id: UUID
    stage: DealStage
    asking_price: float | None
    offer_price: float | None
    final_price: float | None
    contact_name: str | None
    contact_phone: str | None
    contact_email: str | None
    notes: str | None
    next_action: str | None
    next_action_date: datetime | None
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


# ---------- Analysis ----------
class AnalysisCreate(BaseModel):
    property_id: UUID
    deal_id: UUID | None = None
    purchase_price: float
    down_payment: float
    loan_amount: float
    interest_rate: float
    loan_term_years: int
    monthly_rent: float
    other_income: float = 0
    property_tax: float
    insurance: float
    maintenance_pct: float = 5
    vacancy_pct: float = 5
    management_pct: float = 8
    hoa: float = 0
    utilities: float = 0


class AnalysisOut(BaseModel):
    id: UUID
    property_id: UUID
    purchase_price: float
    down_payment: float
    loan_amount: float
    interest_rate: float
    loan_term_years: int
    monthly_rent: float
    other_income: float
    property_tax: float
    insurance: float
    maintenance_pct: float
    vacancy_pct: float
    management_pct: float
    hoa: float
    utilities: float
    calculated_noi: float | None
    calculated_cap_rate: float | None
    calculated_cash_on_cash: float | None
    calculated_monthly_cash_flow: float | None
    calculated_dscr: float | None
    created_at: datetime

    model_config = {"from_attributes": True}
