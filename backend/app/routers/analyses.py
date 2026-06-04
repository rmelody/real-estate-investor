from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from uuid import UUID
from typing import List

from app.database import get_db
from app.models import Analysis, Property
from app.schemas import AnalysisCreate, AnalysisOut
from app.auth import get_current_user
from app.services.analysis_calculator import (
    AnalysisInput,
    calculate_analysis,
)

router = APIRouter()


@router.post("/", response_model=AnalysisOut, status_code=201)
async def create_analysis(
    data: AnalysisCreate,
    db: AsyncSession = Depends(get_db),
    user_id: str = Depends(get_current_user),
):
    # Verify property belongs to user
    prop_result = await db.execute(
        select(Property).where(
            Property.id == data.property_id,
            Property.user_id == user_id
        )
    )
    if not prop_result.scalar_one_or_none():
        raise HTTPException(status_code=404, detail="Property not found")

    # Run financial calculations
    calc_input = AnalysisInput(
        purchase_price=data.purchase_price,
        down_payment=data.down_payment,
        loan_amount=data.loan_amount,
        interest_rate=data.interest_rate,
        loan_term_years=data.loan_term_years,
        monthly_rent=data.monthly_rent,
        other_income=data.other_income,
        property_tax=data.property_tax,
        insurance=data.insurance,
        maintenance_pct=data.maintenance_pct,
        vacancy_pct=data.vacancy_pct,
        management_pct=data.management_pct,
        hoa=data.hoa,
        utilities=data.utilities,
    )

    result = calculate_analysis(calc_input)

    # Create analysis record
    analysis = Analysis(
        **data.model_dump(),
        calculated_noi=result.noi,
        calculated_cap_rate=result.cap_rate,
        calculated_cash_on_cash=result.cash_on_cash,
        calculated_monthly_cash_flow=result.monthly_cash_flow,
        calculated_dscr=result.dscr,
    )

    db.add(analysis)
    await db.commit()
    await db.refresh(analysis)
    return analysis


@router.get("/{analysis_id}", response_model=AnalysisOut)
async def get_analysis(
    analysis_id: UUID,
    db: AsyncSession = Depends(get_db),
    user_id: str = Depends(get_current_user),
):
    result = await db.execute(
        select(Analysis)
        .join(Property)
        .where(Analysis.id == analysis_id, Property.user_id == user_id)
    )
    analysis = result.scalar_one_or_none()
    if not analysis:
        raise HTTPException(status_code=404, detail="Analysis not found")
    return analysis


@router.get("/", response_model=List[AnalysisOut])
async def list_analyses(
    property_id: UUID | None = None,
    db: AsyncSession = Depends(get_db),
    user_id: str = Depends(get_current_user),
):
    q = (
        select(Analysis)
        .join(Property)
        .where(Property.user_id == user_id)
        .order_by(Analysis.created_at.desc())
    )
    if property_id:
        q = q.where(Analysis.property_id == property_id)

    result = await db.execute(q)
    return result.scalars().all()