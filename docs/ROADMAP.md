# Propwise Product Roadmap

## Launched / Done ✅

| Area | Feature | Status |
|------|---------|--------|
| Platform | Phase 1 scaffold: Docker, FastAPI, Next.js, Clerk auth, PostgreSQL | ✅ Done |
| Platform | GitHub repo with CI-ready structure | ✅ Done |
| Platform | Kanban-based autonomous agent fleet (CEO, CoS, Infra, Market Analyst) | ✅ Live |
| Platform | Dashboard with kanban board accessible on port 9119 | ✅ Live |
| Deal Analyzer | MVP requirements and acceptance criteria | ✅ Done |
| Deal Analyzer | UX flows and wireframes | ✅ Done |
| Deal Analyzer | Frontend components and pages | ✅ Done |
| Deal Analyzer | Backend APIs and data pipeline | ✅ Done |
| Deal Analyzer | Scoring model and evaluation | ✅ Done |
| Deal Analyzer | Test strategy and QA plan | ✅ Done |
| Market Intel | FRED API integration (mortgage rates, inventory, permits) | ✅ Done |
| Market Intel | Texas housing data pipeline | ✅ Done |
| Market Intel | Houston submarket deep dive | ✅ Done |
| Market Intel | Sugar Land/Missouri City submarket analysis | ✅ Done |
| Market Intel | Investor sentiment tracking via X/Twitter | ✅ Done |
| Market Intel | National weekly housing snapshot | ✅ Done |
| Market Intel | ML forecast model pipeline | ✅ Done |
| Market Intel | Investor-facing market report template | ✅ Done |
| Market Intel | Austin/Dallas market expansion prep | ✅ Done |
| Infrastructure | VPS health monitoring and backup system | ✅ Done |
| Infrastructure | Gateway with embedded kanban dispatcher | ✅ Live |
| Infrastructure | Daily CEO standup cron | ✅ Live |
| Infrastructure | Grok OAuth health check cron | ✅ Live |
| Infrastructure | Weekly Texas market summary cron (Mondays) | ✅ Live |
| Profiles | CEO, CoS, Infra, Market Analyst, Developer, Backend, Frontend, ML Engineer | ✅ Live |

## In Progress 🔄

| Area | Feature | Assignee |
|------|---------|----------|
| Deal Analyzer | Housing market data integration into scoring | Developer |
| Portfolio Dashboard | Multi-property view with performance charts | Frontend |
| Portfolio Dashboard | Aggregation API for metrics | Backend |
| Portfolio Dashboard | Alert system backend | Backend |
| Cash-Flow Module | 5-10 year projection engine | Backend |
| Cash-Flow Module | ARV calculator and rehab cost builder UI | Frontend |
| Market Intel | San Antonio market overview | Market Analyst |
| Market Intel | Texas property insurance cost trends | Market Analyst |
| Market Intel | 1031 exchange volume trends | Market Analyst |
| Market Intel | Short-term rental regulation impact | Market Analyst |
| Platform | GitHub commit/push workflow for workers | Developer |
| Platform | Daily git auto-commit cron | Infra |
| Platform | CONTRIBUTING.md for worker workflow | Developer |
| Profiles | Market Analyst dedicated profile | ✅ Live |

## Next Up (v0.2 — July 2026) 📋

| Priority | Feature | Why |
|----------|---------|-----|
| P0 | Portfolio Dashboard MVP (view, charts, alerts) | Core competitive gap vs PropStream |
| P0 | Cash-Flow projection + rehab/ARV module | Match DealCheck depth |
| P1 | Mobile responsive PWA | Field use for investors |
| P1 | AI Market Intelligence Layer (buy/hold/sell signals) | Differentiator from competitors |
| P1 | Personalized market reports per user zip code | Core Propwise value prop |
| P2 | 1031 Exchange & Tax calculator | Add-on feature |
| P2 | PDF/Excel export for reports | Professional polish |
| P2 | QuickBooks/Xero sync | Integrations |

## Future (v0.3 — August 2026+) 🔮

| Feature | Notes |
|---------|-------|
| Property data / comps / search integration (Zillow, Redfin, MLS) | Big competitive gap |
| Portfolio tracking dashboard with alerts | Multi-property management |
| User onboarding and subscription tiers | Revenue model |
| Market Analyst public persona (X account, name, thought leadership) | Drive business to Propwise |
| AI-powered buy/hold/sell recommendations | ML differentiation |
| Mobile app (native or PWA) | Field accessibility |
| CRM hooks and deal follow-up automation | Workflow integration |

## How We Ship

- **CEO** sets direction, prioritizes, delegates
- **Market Analyst** researches and feeds data into product decisions
- **CoS** keeps the board flowing, unblocks, monitors agent health
- **Infra** keeps the VPS and containers running 24/7
- **Developer / Frontend / Backend / ML Engineer** execute via kanban tasks
- All work goes through the kanban board: `http://2.24.108.56:9119`
- Daily standup delivered via cron at 6AM UTC