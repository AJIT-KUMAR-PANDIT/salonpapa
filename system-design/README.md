# SalonPapa — Complete System Design

Comprehensive system design for **SalonPapa**, a three-tenant salon booking marketplace platform built with React 19 + TypeScript + Vite + Tailwind CSS 4 + Appwrite.

## Document Index

### High-Level Design (HLD)
| # | Section | What It Covers |
|---|---------|---------------|
| 1 | [HLD — System Context & Architecture](./HLD.md#1-introduction) | Scope, tech stack, glossary, references |
| 2 | [HLD — Overall System Architecture](./HLD.md#2-overall-system-architecture) | System context diagram (ASCII), architectural style table, tenant isolation model, component decomposition tree |
| 3 | [HLD — Deployment Architecture](./HLD.md#3-deployment-architecture) | Deployment topology (frontend + backend + external), environments (dev/staging/prod), CI/CD pipeline |
| 4 | [HLD — Data Flow Architecture](./HLD.md#4-data-flow-architecture) | Request/response flow, booking end-to-end data flow diagrams |
| 5 | [HLD — Cross-Cutting Concerns](./HLD.md#5-cross-cutting-concerns) | Security, performance targets (LCP/FCP/CLS/TTI), accessibility (WCAG), error handling, logging |
| 6 | [HLD — Design Decisions & Trade-offs](./HLD.md#6-design-decisions--trade-offs) | Why Wouter, why TanStack Query, why Appwrite, why shadcn/ui — with comparison tables |
| 7 | [HLD — Architecture Summary](./HLD.md#7-application-architecture-summary) | Full tech stack table, file organization tree |

### Low-Level Design (LLD)
| # | Section | What It Covers |
|---|---------|---------------|
| 1 | [LLD Part 1 — Module Specs: Router, Layouts](./LLD_Part1.md#1-module-specifications) | Wouter routing table, dispatch algorithm, Customer/Dashboard/Admin layout specs with props interfaces and responsiveness tables |
| 2 | [LLD Part 1 — Customer Pages (12)](./LLD_Part1.md#13-customer-pages-module) | Every page: state variables, data dependencies, UI structure, grid layouts, fallback data, status color mappings |
| 3 | [LLD Part 1 — Partner Dashboard (7)](./LLD_Part1.md#14-partner-dashboard-module) | Each page: KPI cards with values/charts, CRUD tables with columns/status badges, stub vs rendered status |
| 4 | [LLD Part 1 — Admin Platform (5)](./LLD_Part1.md#15-admin-platform-module) | Each page: platform metrics, charts, required features for stub pages |
| 5 | [LLD Part 1 — API Client Hooks](./LLD_Part1.md#16-api-client-hooks-module) | Interface contract for all 14 hooks (input params, return types, source pages), generic patterns |
| 6 | [LLD Part 1 — UI Component Library](./LLD_Part1.md#17-ui-component-library-summary) | 50+ components by category with descriptions |
| 7 | [LLD Part 1 — Database Schema](./LLD_Part1.md#2-database-schema) | All 11 collections with attribute names, types, sizes/constraints, required flags, index types, security rules |
| 8 | [LLD Part 1 — Index Summary](./LLD_Part1.md#22-index-summary) | Composite indices table + unique constraints |
| 9 | [LLD Part 1 — Appwrite Security Rules](./LLD_Part1.md#23-appwrite-security-rules-per-collection) | Per-collection read/write rules as pseudocode |

| # | Section | What It Covers |
|---|---------|---------------|
| 10 | [LLD Part 2 — API Contracts (Auth)](./LLD_Part2.md#31-auth-endpoints) | All 4 auth endpoints with request/response bodies and error tables |
| 11 | [LLD Part 2 — API Contracts (B2C)](./LLD_Part2.md#32-customer-b2c-endpoints) | All 16 customer endpoints with query params, schemas, error codes |
| 12 | [LLD Part 2 — API Contracts (B2B/B2A)](./LLD_Part2.md#33-partner-b2b-endpoints) | All 15+ partner and admin endpoints |
| 13 | [LLD Part 2 — Booking Engine Algorithm](./LLD_Part2.md#4-booking-engine--algorithm-specification) | Time slot availability calculation (full algorithm), booking confirmation logic (5-step validation + payment), cancellation policy algorithm |
| 14 | [LLD Part 2 — Security Detail](./LLD_Part2.md#5-security--authorization-detail) | Auth flow diagram, route-level guard pseudocode, data access matrix, input validation rules table |
| 15 | [LLD Part 2 — Error Handling](./LLD_Part2.md#6-error-handling-specification) | Standard error contract, 9-code error registry, frontend error handling strategy, network retry config |
| 16 | [LLD Part 2 — Testing Strategy](./LLD_Part2.md#7-testing-strategy) | Test pyramid, unit test spec, hook mocking pattern (MSW), 5 E2E test paths, component test specs, file inventory |

### Detailed Flow Charts
| # | Document | What It Covers |
|---|----------|---------------|
| 1 | [Flow Charts](./02-flow-charts.md) | 7 ASCII flow diagrams |
| 2 | [Data Model & ERD](./03-data-model.md) | Entity relationship diagram, entity field specs |
| 3 | [API Design](./04-api-design.md) | REST endpoint catalogue + hooks mapping |
| 4 | [Component Architecture](./05-component-architecture.md) | Component tree, page mapping, layouts |
| 5 | [Implementation Roadmap](./06-implementation-roadmap.md) | Phased plan (P0–P4), Appwrite schema proposal |

### SDLC — Software Development Life Cycle
| # | Section | What It Covers |
|---|---------|---------------|
| 1 | [SDLC Overview & Model Selection](./SDLC.md#2-sdlc-model-selection--rationale) | Agile-Waterfall Hybrid model, tech stack summary, success metrics (LCP/FCP/CLS/TTI targets) |
| 2 | [Requirements Analysis (Phase 1)](./SDLC.md#3-phase-1--requirements-analysis) | **28 FRs** + **7 NFRs**, scope boundary table, requirements gathering artifacts |
| 3 | [System Design (Phase 2)](./SDLC.md#4-phase-2--system-design) | Design activities/artifacts, 3 design review gates with participants and outcomes |
| 4 | [Implementation — 5 Sprints (Phase 3)](./SDLC.md#5-phase-3--implementation-development) | Sprint breakdown (240h total), coding standards, component size limits, import conventions |
| 5 | [Testing & QA (Phase 4)](./SDLC.md#6-phase-4--testing--qa) | Test pyramid (~98 tests total), E2E paths (5 scenarios), performance targets, 3 QA gates |
| 6 | [Deployment & Release (Phase 5)](./SDLC.md#7-phase-5--deployment--release) | Environment setup sequence, launch checklist (12 items), release notes template |
| 7 | [Maintenance & Evolution (Phase 6)](./SDLC.md#8-phase-6--maintenance--evolution) | Support tiers (P0–P3), post-launch roadmap v1.1→v2.1, monitoring/alerting, incident response procedure |
| 8 | [Timeline & Milestones](./SDLC.md#9-project-timeline--milestones) | Gantt chart (13 weeks), 7 milestones, week-by-week activity breakdown |
| 9 | [Team Structure & Communication](./SDLC.md#10-resource-allocation--team-structure) | 6-role roster (~700h total), communication plan (6 meetings), tooling stack table |
| 10 | [Risk Management](./SDLC.md#11-risk-management) | **10 risks** with likelihood/impact/mitigation, risk response matrix |
| 11 | [Deliverables & Quality Gates](./SDLC.md#12-deliverables-checklist) | **13 documents mapped to phases**, 5 quality gates with entry/exit criteria |

### Deployment
| # | Document | What It Covers |
|---|----------|---------------|
| 1 | [Deployment Guide](./deployment/deployment-guide.md) | Appwrite setup (manual + script), frontend deploy (Vercel/Netlify/Cloudflare/Docker), env config, launch checklist |
| 2 | [Auto-Setup Script](./deployment/auto_setup_appwrite.py) | Python script that creates all 11 collections + 4 buckets in one command |

---

## Quick Reference

### System at a Glance

```
┌─────────────┐    ┌──────────────┐    ┌──────────────┐
│  Customer   │    │  Partner     │    │    Admin     │
│  (/)        │    │  (/dashboard)│    │   (/admin)   │
│             │    │              │    │              │
│ • Browse    │    │ • Manage     │    │ • Oversee    │
│ • Search    │    │   services   │    │   platform   │
│ • Book      │    │ • Accept bkgs│    │ • Approve    │
│ • Wallet    │    │ • Staff mgmt │    │   salons     │
│ • Profile   │    │ • View revs  │    │ • Analytics  │
└─────────────┘    └──────────────┘    └──────────────────┘
       │                  │                   │
       └──────────────────┼───────────────────┘
                          ▼
               ┌────────────────────┐
               │   React SPA        │
               │   Wouter Router    │
               │   TanStack Query   │
               │   shadcn/ui (50+)  │
               └────────┬───────────┘
                        ▼
               ┌────────────────────┐
               │   Appwrite Backend │
               │   Auth / DB / Stg  │
               └────────────────────┘
```

### Key Metrics

| Metric | Value |
|--------|-------|
| Total Pages | **24** (12 customer + 7 dashboard + 5 admin) |
| UI Components | **50+** shadcn/ui primitives |
| API Hooks (stubbed) | **14** custom hooks in `api-client.ts` |
| Database Collections | **11** Appwrite collections |
| API Endpoints | **35+** REST endpoints specified |
| Booking States | **5** (pending → confirmed → in_progress → completed / cancelled) |
| Tenant Types | **3** (Customer, Partner, Super Admin) |
| Total Source Files | **~85** |

### Per-Doc File Sizes

| Document | Lines | Size |
|----------|-------|------|
| HLD.md | ~500+ | High-level design |
| LLD_Part1.md | ~600+ | Module specs + DB schema |
| LLD_Part2.md | ~700+ | API contracts + algorithms + testing |
| 01-system-overview.md | 88 | Tech stack & architecture |
| 02-flow-charts.md | 416 | ASCII flow diagrams |
| 03-data-model.md | 165 | ERD & entities |
| 04-api-design.md | 125 | REST endpoints |
| 05-component-architecture.md | 137 | Component mapping |
| 06-implementation-roadmap.md | 375 | Phased plan (P0–P4) |
| SDLC.md | 500+ | Full SDLC (reqs, design, dev, test, deploy, maintenance) |

---

## How to Use This Design Doc

### For Architects & Stakeholders
1. Start with **[HLD.md](./HLD.md)** — get the big picture: architecture, deployment, cross-cutting concerns
2. Read **[02-flow-charts.md](./02-flow-charts.md)** — visual journey maps for each user type

### For Backend Developers
1. **[LLD_Part1.md §2](./LLD_Part1.md#2-database-schema)** — all 11 collection schemas with types, constraints, indices
2. **[LLD_Part2.md §3](./LLD_Part2.md#3-api-contract-specifications)** — every API endpoint with request/response bodies
3. **[06-implementation-roadmap.md §6.3](./06-implementation-roadmap.md#63-appwrite-backend-structure-proposed)** — Appwrite project layout

### For Frontend Developers
1. **[LLD_Part1.md §1](./LLD_Part1.md#1-module-specifications)** — every component with props, state, data deps
2. **[LLD_Part2.md §4](./LLD_Part2.md#4-booking-engine--algorithm-specification)** — booking algorithms (availability calc, confirmation, cancellation)
3. **[05-component-architecture.md](./05-component-architecture.md)** — page-to-component mapping

### For QA / Test Engineers
1. **[LLD_Part2.md §7](./LLD_Part2.md#7-testing-strategy)** — test pyramid, E2E paths, component specs, hook mocking patterns
2. **[02-flow-charts.md](./02-flow-charts.md)** — expected user flows to automate

### For Product Managers & Scrum Masters
1. **[SDLC.md](./SDLC.md)** — complete lifecycle: requirements (28 FRs + 7 NFRs), sprint breakdown, timeline (13 weeks, 7 milestones), team structure (~700h), risk register (10 risks)
2. **[HLD.md §6](./HLD.md#6-design-decisions--trade-offs)** — design rationale and trade-offs
