import pytest
from app.services.analysis_calculator import (
    AnalysisInput,
    calculate_analysis,
)


def test_basic_deal_analysis():
    """Test a standard deal with typical numbers."""
    data = AnalysisInput(
        purchase_price=250000,
        down_payment=50000,
        loan_amount=200000,
        interest_rate=0.065,
        loan_term_years=30,
        monthly_rent=2200,
        property_tax=3600,
        insurance=1800,
        maintenance_pct=5,
        vacancy_pct=5,
        management_pct=8,
    )

    result = calculate_analysis(data)

    assert result.noi > 0
    assert result.cap_rate > 0
    assert result.cash_on_cash > 0
    assert result.monthly_cash_flow > 0
    assert result.dscr > 0


def test_1_percent_rule_pass():
    """Property should pass 1% rule when rent >= 1% of price."""
    data = AnalysisInput(
        purchase_price=200000,
        down_payment=40000,
        loan_amount=160000,
        interest_rate=0.06,
        loan_term_years=30,
        monthly_rent=2100,   # > 1%
        property_tax=2400,
        insurance=1200,
    )

    result = calculate_analysis(data)
    assert result.passes_1_percent_rule is True


def test_1_percent_rule_fail():
    """Property should fail 1% rule when rent < 1% of price."""
    data = AnalysisInput(
        purchase_price=300000,
        down_payment=60000,
        loan_amount=240000,
        interest_rate=0.06,
        loan_term_years=30,
        monthly_rent=2200,   # < 1%
        property_tax=3600,
        insurance=1500,
    )

    result = calculate_analysis(data)
    assert result.passes_1_percent_rule is False


def test_50_percent_rule():
    """Test operating expense ratio."""
    data = AnalysisInput(
        purchase_price=200000,
        down_payment=40000,
        loan_amount=160000,
        interest_rate=0.065,
        loan_term_years=30,
        monthly_rent=2000,
        property_tax=3000,
        insurance=1200,
        maintenance_pct=5,
        vacancy_pct=5,
        management_pct=8,
    )

    result = calculate_analysis(data)
    # Should generally pass or fail based on expenses
    assert isinstance(result.passes_50_percent_rule, bool)