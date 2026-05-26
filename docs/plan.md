# Real Estate Investor App — MVP Plan

> **Status:** Planning | **Date:** 2026-05-26 | **Author:** Hermes Agent (Ryan's orchestrator)

---

## 1. Market Context

### Competitor Landscape

| Tool | Price/mo | Best For | Gap |
|------|----------|----------|-----|
| Stessa | Free–$20 | Rental tracking, taxes | No deal analysis, no pipeline |
| PropStream | $99–$699 | Deal sourcing, property data | No financial tracking, no CRM |
| DealMachine | $99–$499 | All-in-one data + outreach | Pricey, SaaS-only |
| REISift | $49 | CRM + marketing | No financial modeling |
| DealCheck | Free–$20 | Calculators, reports | No pipeline, no tracking |
| REI BlackBook | $97–$297 | CRM + automation | No deal analysis tools |

### The Gap

**No self-hosted, open-source platform** combines all three pillars:
1. Deal analysis (financial modeling)
2. Pipeline/CRM (lead → close tracking)
3. Portfolio management (income/expense tracking per property)

Every competitor is SaaS with monthly fees. Ryan wants his own system, controlled by Hermes + OpenHands, with gbrain as the system of record.

---

## 2. What We're Building

**A self-hosted real estate investor platform** with three integrated modules:

### Module A: Deal Analyzer
- Property input form (address, price, type, beds/baths, sqft, year built)
- Income inputs (monthly rent, other income)
- Expense inputs (taxes, insurance, maintenance, vacancy, management, HOA, utilities)
- Financing inputs (loan amount, rate, term, down payment)
- Auto-calculated metrics:
  - NOI (Net Operating Income)
  - Cap Rate
  - Cash-on-Cash Return
  - Monthly Cash Flow
  - IRR (projected)
  - DSCR (Debt Service Coverage Ratio)
  - 50% Rule check
  - 1% Rule check
- Amortization schedule generation
- Side-by-side property comparison
- PDF export of analysis report

### Module B: Deal Pipeline (CRM)
- Deal stages: Lead → Contacted → Analyzing → Offer → Negotiation → Due Diligence → Closed Won / Closed Lost
- Property card per deal with key metrics preview
- Notes and activity log per deal
- Task reminders / follow-ups
- Quick-filter views: "Needs follow-up", "Under contract", "Hot leads"

### Module C: Portfolio Tracker
- Owned property registry with purchase details
- Monthly income/expense tracking per property
- Tax-ready annual reports (Schedule E categories)
- Performance dashboard: total equity, cash flow, ROI over time
- Document storage (deeds, leases, inspection reports)

---

## 3. Tech Stack

| Layer | Choice | Why |
|-------|--------|-----|
| **Frontend** | Next.js 14 (App Router) + TypeScript | SSR, API routes, React ecosystem |
| **Backend** | FastAPI (Python) | Hermes/OpenHands native, financial calc in Python |
| **Database** | PostgreSQL + SQLAlchemy | Relational data, mature, Hermes-friendly |
| **Auth** | NextAuth.js or Clerk | Quick setup, OAuth/SMS options |
| **UI** | Tailwind CSS + shadcn/ui | Fast styling, component library |
| **Charts** | Recharts or Tremor | Financial dashboards |
| **PDF** | ReportLab (Python) or browser print | Analysis reports |
| **Deploy** | Docker Compose (matching Hermes setup) | Same infra, same host |
| **CI/CD** | GitHub Actions | Standard |
| **AI Layer** | Hermes agents (orchestrator) + OpenHands (coder) | Tiered delegation via gbrain |

---

## 4. Data Model (Core Tables)

```
properties
├── id, address, city, state, zip
├── property_type (single_family, multi_family, condo, commercial)
├── beds, baths, sqft, year_built
├── status (lead, analyzing, owned, sold)
├── purchase_price, purchase_date, current_value
├── notes
└── created_at, updated_at

deals (pipeline tracking)
├── id, property_id (FK)
├── stage (lead, contacted, analyzing, offer, negotiation, due_diligence, closed_won, closed_lost)
├── asking_price, offer_price, final_price
├── expected_cap_rate, expected_cash_flow
├── contact_name, contact_phone, contact_email
├── notes, next_action, next_action_date
└── created_at, updated_at

analyses
├── id, property_id (FK), deal_id (FK, nullable)
├── purchase_price, down_payment, loan_amount, interest_rate, loan_term
├── monthly_rent, other_income
├── property_tax, insurance, maintenance_pct, vacancy_pct, management_pct, hoa, utilities
├── calculated_noi, calculated_cap_rate, calculated_cash_on_cash
├── calculated_monthly_cash_flow, calculated_dscr, calculated_irr
└── created_at

transactions (income/expenses for owned properties)
├── id, property_id (FK)
├── type (income, expense)
├── category (rent, tax, insurance, repair, management, etc.)
├── amount, date, description
└── created_at

documents
├── id, property_id (FK)
├── name, file_path, doc_type (deed, lease, inspection, tax, photo, other)
└── uploaded_at
```

---

## 5. Implementation Phases

### Phase 1: Foundation (Sprint 1)
**Goal:** Repo, scaffolding, database, auth, property CRUD

- [ ] Create GitHub repo `real-estate-investor`
- [ ] Docker Compose setup (Next.js + FastAPI + PostgreSQL)
- [ ] FastAPI project scaffold with SQLAlchemy models
- [ ] Next.js project scaffold with shadcn/ui + Tailwind
- [ ] Database migrations (properties, users tables)
- [ ] Basic auth (email/password or OAuth)
- [ ] Property create/read/update/delete UI + API
- [ ] CI pipeline (lint, type-check, test)

### Phase 2: Deal Analyzer (Sprint 2)
**Goal:** The financial engine — input numbers, get metrics

- [ ] Analysis model + API endpoint
- [ ] Financial calculation engine (NOI, cap rate, cash-on-cash, cash flow, DSCR, IRR)
- [ ] Amortization schedule generator
- [ ] Analysis input form UI (property + income + expenses + financing)
- [ ] Results dashboard with key metrics cards
- [ ] 1% Rule / 50% Rule indicators
- [ ] PDF export of analysis

### Phase 3: Deal Pipeline (Sprint 3)
**Goal:** Track leads through stages to close

- [ ] Deals model + API (CRUD, stage transitions)
- [ ] Kanban board view (columns = stages, cards = deals)
- [ ] Deal detail page (property info + analysis + notes)
- [ ] Activity log / notes per deal
- [ ] Task reminders (next action + date)
- [ ] Pipeline metrics (deals by stage, conversion rate)

### Phase 4: Portfolio Tracker (Sprint 4)
**Goal:** Track owned properties, income, expenses

- [ ] Transactions model + API
- [ ] Income/expense entry form per property
- [ ] Monthly cash flow view per property
- [ ] Portfolio dashboard (total equity, cash flow, ROI)
- [ ] Tax report (Schedule E categories, annual summary)
- [ ] Document upload/storage per property

### Phase 5: AI Integration (Sprint 5)
**Goal:** Hermes + gbrain powering the app

- [ ] gbrain schema (Property, Deal, Analysis entities)
- [ ] Hermes agents for: deal sourcing research, comps analysis, market trends
- [ ] OpenHands delegation hooks for code maintenance
- [ ] AI-assisted property analysis (auto-populate from address/MLS data)
- [ ] Natural language queries ("show me all properties with cap rate > 8%")

---

## 6. Risks & Decisions

| Risk | Mitigation |
|------|------------|
| Property data sourcing (MLS/comps) | Start manual entry; layer API integrations later (ATTOM, RentCast) |
| Financial calc accuracy | Validate against BiggerPockets calculator, DealCheck outputs |
| Solo dev capacity | OpenHands handles code tasks; Hermes orchestrates |
| Scope creep | MVP = 4 sprints then ship; AI layer is Phase 5 enhancement |

**Open decisions:**
- Auth: Clerk (fastest) vs NextAuth (more control)?
- Hosting: same VPS as Hermes (2.24.108.56)?
- Domain: need one, or just IP:port for now?
- Open source license: MIT or AGPL?

---

## 7. Next Actions

1. **Ryan confirms scope** — MVP phases 1-4, AI in phase 5
2. **Ryan picks auth approach** — Clerk vs NextAuth
3. **Create repo** — `real-estate-investor` on Ryan's GitHub
4. **Phase 1 begins** — scaffold + property CRUD