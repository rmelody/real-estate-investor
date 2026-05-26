import uuid
from datetime import datetime
from sqlalchemy import String, Float, Integer, DateTime, ForeignKey, Text, Enum as SAEnum
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database import Base
import enum


class PropertyStatus(str, enum.Enum):
    lead = "lead"
    analyzing = "analyzing"
    owned = "owned"
    sold = "sold"


class PropertyType(str, enum.Enum):
    single_family = "single_family"
    multi_family = "multi_family"
    condo = "condo"
    townhouse = "townhouse"
    commercial = "commercial"


class Property(Base):
    __tablename__ = "properties"

    id: Mapped[uuid.UUID] = mapped_column(primary_key=True, default=uuid.uuid4)
    address: Mapped[str] = mapped_column(String(255))
    city: Mapped[str] = mapped_column(String(100))
    state: Mapped[str] = mapped_column(String(2))
    zip_code: Mapped[str] = mapped_column(String(10))
    property_type: Mapped[PropertyType] = mapped_column(SAEnum(PropertyType), default=PropertyType.single_family)
    status: Mapped[PropertyStatus] = mapped_column(SAEnum(PropertyStatus), default=PropertyStatus.lead)
    beds: Mapped[int | None] = mapped_column(Integer, nullable=True)
    baths: Mapped[float | None] = mapped_column(Float, nullable=True)
    sqft: Mapped[int | None] = mapped_column(Integer, nullable=True)
    year_built: Mapped[int | None] = mapped_column(Integer, nullable=True)
    purchase_price: Mapped[float | None] = mapped_column(Float, nullable=True)
    purchase_date: Mapped[datetime | None] = mapped_column(DateTime, nullable=True)
    current_value: Mapped[float | None] = mapped_column(Float, nullable=True)
    notes: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    user_id: Mapped[str] = mapped_column(String(100), index=True)

    deals: Mapped[list["Deal"]] = relationship(back_populates="property", cascade="all, delete-orphan")
    analyses: Mapped[list["Analysis"]] = relationship(back_populates="property", cascade="all, delete-orphan")


class DealStage(str, enum.Enum):
    lead = "lead"
    contacted = "contacted"
    analyzing = "analyzing"
    offer = "offer"
    negotiation = "negotiation"
    due_diligence = "due_diligence"
    closed_won = "closed_won"
    closed_lost = "closed_lost"


class Deal(Base):
    __tablename__ = "deals"

    id: Mapped[uuid.UUID] = mapped_column(primary_key=True, default=uuid.uuid4)
    property_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("properties.id"), index=True)
    stage: Mapped[DealStage] = mapped_column(SAEnum(DealStage), default=DealStage.lead)
    asking_price: Mapped[float | None] = mapped_column(Float, nullable=True)
    offer_price: Mapped[float | None] = mapped_column(Float, nullable=True)
    final_price: Mapped[float | None] = mapped_column(Float, nullable=True)
    contact_name: Mapped[str | None] = mapped_column(String(200), nullable=True)
    contact_phone: Mapped[str | None] = mapped_column(String(20), nullable=True)
    contact_email: Mapped[str | None] = mapped_column(String(200), nullable=True)
    notes: Mapped[str | None] = mapped_column(Text, nullable=True)
    next_action: Mapped[str | None] = mapped_column(String(500), nullable=True)
    next_action_date: Mapped[datetime | None] = mapped_column(DateTime, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    property: Mapped["Property"] = relationship(back_populates="deals")


class Analysis(Base):
    __tablename__ = "analyses"

    id: Mapped[uuid.UUID] = mapped_column(primary_key=True, default=uuid.uuid4)
    property_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("properties.id"), index=True)
    deal_id: Mapped[uuid.UUID | None] = mapped_column(ForeignKey("deals.id"), nullable=True)
    purchase_price: Mapped[float] = mapped_column(Float)
    down_payment: Mapped[float] = mapped_column(Float)
    loan_amount: Mapped[float] = mapped_column(Float)
    interest_rate: Mapped[float] = mapped_column(Float)
    loan_term_years: Mapped[int] = mapped_column(Integer)
    monthly_rent: Mapped[float] = mapped_column(Float)
    other_income: Mapped[float] = mapped_column(Float, default=0)
    property_tax: Mapped[float] = mapped_column(Float)
    insurance: Mapped[float] = mapped_column(Float)
    maintenance_pct: Mapped[float] = mapped_column(Float, default=5)
    vacancy_pct: Mapped[float] = mapped_column(Float, default=5)
    management_pct: Mapped[float] = mapped_column(Float, default=8)
    hoa: Mapped[float] = mapped_column(Float, default=0)
    utilities: Mapped[float] = mapped_column(Float, default=0)
    # Calculated fields (stored for quick retrieval)
    calculated_noi: Mapped[float | None] = mapped_column(Float, nullable=True)
    calculated_cap_rate: Mapped[float | None] = mapped_column(Float, nullable=True)
    calculated_cash_on_cash: Mapped[float | None] = mapped_column(Float, nullable=True)
    calculated_monthly_cash_flow: Mapped[float | None] = mapped_column(Float, nullable=True)
    calculated_dscr: Mapped[float | None] = mapped_column(Float, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    property: Mapped["Property"] = relationship(back_populates="analyses")
