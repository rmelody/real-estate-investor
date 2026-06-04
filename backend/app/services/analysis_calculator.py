"""
Deal Analyzer - Financial Calculation Engine
"""
from dataclasses import dataclass
from typing import Optional


@dataclass
class AnalysisInput:
    purchase_price: float
    down_payment: float
    loan_amount: float
    interest_rate: float          # Annual rate as decimal (e.g. 0.065 = 6.5%)
    loan_term_years: int
    monthly_rent: float
    property_tax: float
    insurance: float
    other_income: float = 0.0
    maintenance_pct: float = 5.0
    vacancy_pct: float = 5.0
    management_pct: float = 8.0
    hoa: float = 0.0
    utilities: float = 0.0


@dataclass
class AnalysisResult:
    noi: float
    cap_rate: float
    cash_on_cash: float
    monthly_cash_flow: float
    dscr: float
    annual_debt_service: float
    total_annual_income: float
    total_annual_expenses: float
    passes_1_percent_rule: bool
    passes_50_percent_rule: bool


def calculate_analysis(data: AnalysisInput) -> AnalysisResult:
    """Core financial calculations for a real estate deal."""

    # Income
    gross_rent = data.monthly_rent * 12
    other_income = data.other_income * 12
    total_annual_income = gross_rent + other_income

    # Operating Expenses
    maintenance = gross_rent * (data.maintenance_pct / 100)
    vacancy = gross_rent * (data.vacancy_pct / 100)
    management = gross_rent * (data.management_pct / 100)

    total_operating_expenses = (
        data.property_tax +
        data.insurance +
        maintenance +
        vacancy +
        management +
        data.hoa * 12 +
        data.utilities * 12
    )

    # NOI
    noi = total_annual_income - total_operating_expenses

    # Cap Rate
    cap_rate = (noi / data.purchase_price * 100) if data.purchase_price > 0 else 0

    # Debt Service
    monthly_rate = data.interest_rate / 12
    num_payments = data.loan_term_years * 12

    if monthly_rate > 0 and num_payments > 0:
        monthly_payment = data.loan_amount * (
            monthly_rate * (1 + monthly_rate) ** num_payments
        ) / ((1 + monthly_rate) ** num_payments - 1)
    else:
        monthly_payment = 0

    annual_debt_service = monthly_payment * 12

    # Cash Flow
    monthly_cash_flow = (noi / 12) - monthly_payment
    annual_cash_flow = monthly_cash_flow * 12

    # Cash-on-Cash Return
    cash_on_cash = (annual_cash_flow / data.down_payment * 100) if data.down_payment > 0 else 0

    # DSCR
    dscr = (noi / annual_debt_service) if annual_debt_service > 0 else 0

    # Rule Checks
    passes_1_percent = (data.monthly_rent / data.purchase_price) >= 0.01 if data.purchase_price > 0 else False
    passes_50_percent = (total_operating_expenses / gross_rent) <= 0.50 if gross_rent > 0 else False

    return AnalysisResult(
        noi=round(noi, 2),
        cap_rate=round(cap_rate, 2),
        cash_on_cash=round(cash_on_cash, 2),
        monthly_cash_flow=round(monthly_cash_flow, 2),
        dscr=round(dscr, 2),
        annual_debt_service=round(annual_debt_service, 2),
        total_annual_income=round(total_annual_income, 2),
        total_annual_expenses=round(total_operating_expenses, 2),
        passes_1_percent_rule=passes_1_percent,
        passes_50_percent_rule=passes_50_percent
    )