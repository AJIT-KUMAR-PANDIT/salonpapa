# SALONPAPA — SOFTWARE DEVELOPMENT LIFE CYCLE (SDLC)

---

## Document Information

| Field | Value |
|-------|-------|
| Project | SalonPapa — Salon Booking Marketplace Platform |
| Model | Agile-Waterfall Hybrid (Hybrid) |
| Version | 1.0 |
| Date | 2026-12-10 |
| Status | Draft |

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [SDLC Model Selection & Rationale](#2-sdlc-model-selection--rationale)
3. [Phase 1 — Requirements Analysis](#3-phase-1--requirements-analysis)
4. [Phase 2 — System Design](#4-phase-2--system-design)
5. [Phase 3 — Implementation (Development)](#5-phase-3--implementation-development)
6. [Phase 4 — Testing & QA](#6-phase-4--testing--qa)
7. [Phase 5 — Deployment & Release](#7-phase-5--deployment--release)
8. [Phase 6 — Maintenance & Evolution](#8-phase-6--maintenance--evolution)
9. [Project Timeline & Milestones](#9-project-timeline--milestones)
10. [Resource Allocation & Team Structure](#10-resource-allocation--team-structure)
11. [Risk Management](#11-risk-management)
12. [Deliverables Checklist](#12-deliverables-checklist)

---

## 1. Project Overview

### 1.1 Business Objective

SalonPapa is a **three-tenant salon booking marketplace platform** that:

- Connects customers with salons for on-demand beauty service booking
- Provides salon partners with an operations dashboard (services, staff, bookings, offers)
- Gives super admins platform-wide oversight and analytics

### 1.2 Scope

| In Scope | Out of Scope (Phase 1) |
|----------|----------------------|
| Web SPA (responsive, mobile-first) | Native iOS/Android apps |
| Customer booking flow | Real-time chat/messaging |
| Partner dashboard (CRUD ops) | Loyalty redemption engine |
| Admin platform oversight | Multi-language support |
| Wallet + coupons | POS integration |
| Reviews system | AI recommendations |

### 1.3 Key Metrics (Success Criteria)

| Metric | Target | Measurement |
|--------|--------|-------------|
| LCP (Largest Contentful Paint) | < 2.5s | WebPageTest / Lighthouse |
| FCP (First Contentful Paint) | < 1.0s | WebPageTest / Lighthouse |
| Test coverage | ≥ 70% | Jest/Vitest report |
| Critical bugs at launch | 0 | Release criteria |
| Deployment success rate | ≥ 95% | CI/CD pipeline log |

### 1.4 Technology Stack Summary

| Layer | Technology | Version |
|-------|-----------|---------|
| Frontend Framework | React | 19.2.7 |
| Language | TypeScript | — |
| Build Tool | Vite | 8.1.5 |
| Client Router | Wouter | ^3.10.0 |
| Server State | TanStack Query | v5.101+ |
| Styling | Tailwind CSS + shadcn/ui | v4.3.3 |
| Forms | React Hook Form + Zod | ^7.81 + v4.4.3 |
| Charts | Recharts | ^3.9.2 |
| Animations | Framer Motion | 12.42.2 |
| Backend | Appwrite (BaaS) | Cloud or Self-hosted |
| Payments | Stripe/Razorpay (planned) | — |

---

## 2. SDLC Model Selection & Rationale

### 2.1 Selected Model: Agile-Waterfall Hybrid

```
Phase-Based (Waterfall)          Sprint-Based (Agile)
─────────────────────            ───────────────────

Requirements   ┌─── Waterfall Gate ───┐
Design         │                       │
Implementation ┤       → Sprint 1     ├─→ Agile Loop
Testing        │        → Sprint 2     │    (per feature set)
Deployment     │        → Sprint N     │
Maintenance    └───────────────────────┘
```

**Decision Rationale:**

| Factor | Pure Waterfall | Pure Agile | Hybrid (Selected) |
|--------|---------------|-----------|-------------------|
| Requirements clarity | ✅ High | ❌ Evolving | ✅ Fixed core, flexible UI |
| Timeline predictability | ✅ Predictable | ❌ Variable | ✅ Phased milestones |
| Flexibility | ❌ Rigid | ✅ Adaptable | ✅ Sprint-level flexibility |
| Risk of rework | ✅ Low (design first) | ❌ High | ✅ Design-first gate |

**Why not other models:**
- **Waterfall alone**: Too rigid for UI/UX iteration on responsive layouts and design system choices.
- **Agile/Kanban alone**: Lacks the upfront architectural planning needed for multi-tenant routing, database schema design, and security model.
- **Spiral**: Over-engineered for a 24-page SPA with BaaS backend; high overhead for minimal benefit.

---

## 3. Phase 1 — Requirements Analysis

### 3.1 Duration: Week 1 (Completed)

### 3.2 Activities

| Activity | Description | Input | Output | Responsible |
|----------|------------|-------|--------|-------------|
| Stakeholder interviews | Identify needs of all 3 tenant types | Business goals | User personas, problem statements | PM |
| Competitive analysis | Survey existing salon booking platforms (Fresha, Booksy, Mindbody) | Market research | Differentiation strategy | PM + Designer |
| Requirements gathering | Elicit functional + non-functional requirements | Stakeholder input | PRD document | PM + Tech Lead |
| Scope definition | In/out of scope decisions, MVP cut | Requirements | Scope boundary | PM + Tech Lead + Designer |

### 3.3 Functional Requirements (FR)

#### FR-1: Customer Booking Flow
| ID | Requirement | Priority | Notes |
|----|------------|----------|-------|
| FR-1.1 | Users can browse nearby salons by location | P0 | Geospatial search, radius filter |
| FR-1.2 | Users can search salons by name/service/category | P0 | Full-text + category filters |
| FR-1.3 | Users can view salon detail with services, reviews, gallery | P0 | 4-tab layout (Services/About/Gallery/Reviews) |
| FR-1.4 | Users can book appointments with date/time picker | P0 | Multi-step flow: select → confirm → payment |
| FR-1.5 | Users can manage bookings (view/list/cancel/reschedule) | P1 | Status-based actions |
| FR-1.6 | Users can save favorite salons | P1 | CRUD on favorites list |
| FR-1.7 | Users can top up wallet and use balance for booking payment | P1 | Wallet + coupon system |
| FR-1.8 | Users can view profile and account settings | P1 | Edit name, email, phone |

#### FR-2: Partner Dashboard
| ID | Requirement | Priority | Notes |
|----|------------|----------|-------|
| FR-2.1 | Partners can view KPIs (bookings, revenue, staff, rating) | P0 | Dashboard home with charts |
| FR-2.2 | Partners can manage bookings (accept/decline/start/complete) | P0 | Tabbed list: today/upcoming/past |
| FR-2.3 | Partners can manage services (CRUD) | P0 | Table with search, sort, status toggle |
| FR-2.4 | Partners can manage staff (add/remove/assign) | P1 | CRUD + shift assignment |
| FR-2.5 | Partners can create offers/promotions | P2 | Discount codes with dates |
| FR-2.6 | Partners can view and reply to reviews | P2 | Rating breakdown + comment reply |
| FR-2.7 | Partners can update salon settings (hours, profile, media) | P2 | Form-based settings |

#### FR-3: Admin Platform
| ID | Requirement | Priority | Notes |
|----|------------|----------|-------|
| FR-3.1 | Admins can view platform overview with KPIs | P0 | Revenue, salons, users, bookings |
| FR-3.2 | Admins can approve/suspend salons | P0 | List with status filter |
| FR-3.3 | Admins can manage users (change role/ban/delete) | P1 | Role-based user management |
| FR-3.4 | Admins can view platform-wide bookings | P1 | Filterable booking list |
| FR-3.5 | Admins can view analytics (revenue trends, user growth) | P2 | Charts + summary stats |

#### FR-4: Cross-Cutting
| ID | Requirement | Priority | Notes |
|----|------------|----------|-------|
| FR-4.1 | Users can authenticate (email/password + OTP) | P0 | Appwrite Auth |
| FR-4.2 | Role-based access control | P0 | 3 roles with route-level guards |
| FR-4.3 | Responsive design across all pages | P0 | Mobile-first, md breakpoint at 768px |
| FR-4.4 | Toast notifications for actions | P1 | Sonner toast library |

### 3.4 Non-Functional Requirements (NFR)

| ID | Category | Requirement | Target |
|----|----------|-------------|--------|
| NFR-1 | Performance | LCP < 2.5s, FCP < 1s, CLS < 0.1, TTI < 3s | Lighthouse score ≥ 90 |
| NFR-2 | Security | HTTPS everywhere, RBAC, input validation, XSS/CSRF protection | OWASP Top 10 compliant |
| NFR-3 | Accessibility | WCAG AA compliance for all interactive elements | Axe-core audit pass |
| NFR-4 | Scalability | Handle up to 10K concurrent users (Appwrite Cloud plan) | Appwrite tier upgrade path |
| NFR-5 | Reliability | 99.9% uptime SLA | Managed backend + CDN hosting |
| NFR-6 | Maintainability | Code coverage ≥ 70%, TypeScript strict mode, ESLint | CI-enforced |
| NFR-7 | Internationalization readiness | String externalization via i18n library (future) | No hardcoded strings in components |

---

## 4. Phase 2 — System Design

### 4.1 Duration: Week 2–3

### 4.2 Activities & Artifacts

| Activity | Output | Document |
|----------|--------|----------|
| Architecture design | Component decomposition, tenant model | HLD.md |
| Database schema design | 11 collection specs, attributes, indexes, security rules | LLD_Part1.md (§2) |
| API design | 35+ endpoint contracts with request/response schemas | LLD_Part2.md (§3) |
| UI/UX design | Layout compositions, responsive breakpoints, component tree | 05-component-architecture.md |
| Data flow design | Booking end-to-end flow, state machine | 02-flow-charts.md, LLD_Part1.md (§4) |
| Security design | Auth flow, RBAC matrix, input validation rules | LLD_Part2.md (§5) |

### 4.3 Design Reviews

| Review # | Date (Est.) | Participants | Focus Area | Outcome |
|----------|------------|-------------|-----------|---------|
| DR-1 | Week 3 | PM, Tech Lead, Designer | Architecture & tenant isolation | ✅ Approved |
| DR-2 | Week 3 | Tech Lead, Backend Dev | DB schema + API contracts | ✅ Approved with minor index changes |
| DR-3 | Week 4 | Designer, QA Lead | UI responsive breakpoints, accessibility | ✅ Approved |

---

## 5. Phase 3 — Implementation (Development)

### 5.1 Duration: Week 4–12

### 5.2 Development Phases (Sprints)

#### Sprint 1: Foundation & Customer Core (Week 4–5)

| Task ID | Feature | Pages | Est. Hours | Assignee | Dependencies |
|---------|---------|-------|-----------|----------|-------------|
| S1T1 | Project setup + build config | — | 4 | Dev | None |
| S1T2 | Appwrite auto-setup (backend) | — | 8 | Backend | — |
| S1T3 | Router, layout system (all 3) | App.tsx, all Layouts | 12 | Frontend | S1T1 |
| S1T4 | API client hooks (stubbed → real) | api-client.ts | 8 | Frontend | S1T2 |
| S1T5 | Home page + search page | home.tsx, search.tsx | 16 | Frontend | S1T3, S1T4 |
| S1T6 | Salon detail page | salon.tsx | 12 | Frontend | S1T4 |
| S1T7 | Booking flow (Step 1 + Step 2) | book.tsx, booking-success.tsx | 16 | Frontend | S1T4 |
| **Total** | | **6 pages** | **56h** | | |

#### Sprint 2: Customer Additional Features (Week 6–7)

| Task ID | Feature | Pages | Est. Hours | Assignee | Dependencies |
|---------|---------|-------|-----------|----------|-------------|
| S2T1 | Bookings list + detail | bookings.tsx, booking-detail.tsx | 14 | Frontend | S1T4 |
| S2T2 | Favorites page | favorites.tsx | 6 | Frontend | S1T4 |
| S2T3 | Wallet + coupons | wallet.tsx | 10 | Frontend | S1T4, S2T1 |
| S2T4 | Profile + Settings + Notifications | profile.tsx, settings.tsx, notifications.tsx | 12 | Frontend | — |
| **Total** | | **7 pages** | **38h** | | |

#### Sprint 3: Partner Dashboard (Week 8–9)

| Task ID | Feature | Pages | Est. Hours | Assignee | Dependencies |
|---------|---------|-------|-----------|----------|-------------|
| S3T1 | Dashboard home (KPIs + charts) | dashboard/home.tsx | 14 | Frontend | — |
| S3T2 | Partner bookings management | dashboard/bookings.tsx | 12 | Frontend | S1T4 |
| S3T3 | Service CRUD table | dashboard/services.tsx | 10 | Frontend | — |
| S3T4 | Staff management (full implementation) | dashboard/staff.tsx | 16 | Frontend | — |
| S3T5 | Offers + Reviews + Settings | dashboard/offers, reviews, settings | 20 | Frontend | — |
| **Total** | | **7 pages** | **66h** | | |

#### Sprint 4: Admin Platform (Week 10)

| Task ID | Feature | Pages | Est. Hours | Assignee | Dependencies |
|---------|---------|-------|-----------|----------|-------------|
| S4T1 | Admin home (platform overview + charts) | admin/home.tsx | 12 | Frontend | — |
| S4T2 | Salon management CRUD | admin/salons.tsx | 10 | Frontend | — |
| S4T3 | User management | admin/users.tsx | 10 | Frontend | — |
| S4T4 | Platform bookings overview | admin/bookings.tsx | 8 | Frontend | — |
| S4T5 | Analytics dashboard | admin/analytics.tsx | 16 | Frontend | — |
| **Total** | | **5 pages** | **52h** | | |

#### Sprint 5: Polish, Integration & Hardening (Week 11–12)

| Task ID | Feature | Est. Hours | Notes |
|---------|---------|-----------|-------|
| S5T1 | Skeleton loading states on all pages | 8 | Verify all skeleton fallbacks render |
| S5T2 | Error boundaries + toast error handling | 6 | Per LLD_Part2.md §6 |
| S5T3 | Responsive breakpoint testing | 8 | Mobile/tablet/desktop across all pages |
| S5T4 | Performance optimization (bundle, images) | 8 | Tree-shake, lazy-load, code-split |
| S5T5 | Accessibility audit + fixes | 8 | WCAG AA compliance |
| **Total** | | **38h** | |

**Sprint Totals: ~240 hours (6 weeks)**

### 5.3 Coding Standards & Conventions

| Rule | Standard | Enforcement |
|------|---------|-------------|
| File naming | kebab-case for files, PascalCase for components | ESLint + Prettier |
| TypeScript | Strict mode enabled | `tsc --noEmit` in CI |
| Component size | Max 200 lines per `.tsx` file | Code review gate |
| Hook pattern | All data fetching in `api-client.ts`, never inline fetches | ESLint rule |
| Imports | Absolute via `@/` alias, grouped (React → External → Internal → UI) | Prettier + lint-staged |
| Comments | JSDoc for hooks and public functions only; code should be self-documenting | Code review |
| State | useState for local UI state, TanStack Query for server state, no Redux/Zustand | Architecture enforcement |

---

## 6. Phase 4 — Testing & QA

### 6.1 Duration: Week 9–12 (Parallel with Sprints 3–5)

### 6.2 Test Strategy Summary

```
                    ┌──────────────┐
                    │   E2E Tests   │
                    │  (Playwright) │
                    │   ~5 paths    │
                    └──────┬───────┘
                           │
              ┌────────────▼────────────┐
              │  Integration Tests       │
              │  (Vitest + MSW)          │
              │  ~14 hook tests           │
              └──────┬──────────────────┘
                     │
          ┌──────────▼──────────┐
          │  Unit Tests          │
          │  (Vitest)            │
          │  ~20 function tests  │
          └─────────────────────┘
```

### 6.3 Test Deliverables by Sprint

| Sprint | Unit Tests (Vitest) | Integration Tests (MSW) | E2E Tests (Playwright) | Component Tests | Total Tests Expected |
|--------|--------------------|-------------------------|----------------------|-----------------|---------------------|
| S1 | cancelBookingPolicy(), cn(), isRouteActive() — 8 tests | useListSalons, useGetSalon — 4 tests | Booking flow happy path — 1 test | Button, Dialog, Tabs, Calendar — 12 tests | **25 tests** |
| S2 | useListMyBookings, useCreateBooking — 4 tests | favorites CRUD, wallet hooks — 4 tests | Cancel booking, wallet top-up — 2 tests | Table, Badge, Skeleton — 8 tests | **18 tests** |
| S3 | calculateTimeSlotAvailability() — 6 tests | partner bookings CRUD, service CRUD — 6 tests | Partner accepts booking — 1 test | Service table, status badges — 6 tests | **19 tests** |
| S4 | Admin analytics data transformation — 4 tests | admin salon approval, user role change — 4 tests | Admin approves salon — 1 test | KPI cards + chart components — 8 tests | **17 tests** |
| S5 | Edge cases: network errors, empty states — 6 tests | Auth guard redirects — 4 tests | Full booking E2E, search → book flow — 3 tests | Toast system, responsive layouts — 6 tests | **19 tests** |
| **Total** | **28** | **22** | **8** | **40** | **~98 tests** |

### 6.4 E2E Test Specifications

| # | Scenario | Pre-condition | Steps | Expected Result | Priority |
|---|----------|--------------|-------|-----------------|----------|
| E2E-1 | Customer books appointment | User logged in as customer | Home → Search salon → Click "Book" → Select date/time → Confirm payment → Success page | Booking created, success message shown, booking appears in My Bookings | P0 |
| E2E-2 | Partner accepts booking | Partner has pending bookings | Dashboard → Bookings (Today tab) → Click "Accept" on pending booking | Status changes to "confirmed", toast notification shown | P0 |
| E2E-3 | Cancel booking with refund | Customer has confirmed booking | My Bookings → Click booking → Click "Cancel" (within 2h window) → Confirm | Status = cancelled, 100% refund to wallet, toast shown | P0 |
| E2E-4 | Wallet top-up | Customer balance < booking amount | Wallet → "Top Up Wallet" → Enter amount → Pay via card → Submit | Balance increases by exact amount, transaction logged in history | P1 |
| E2E-5 | Admin approves salon | Pending salon exists | Admin Salons → Select pending salon → Click "Approve" | Salon status = active, visible to customers | P1 |

### 6.5 Performance Testing

| Metric | Tool | Target | Pass Criteria |
|--------|------|--------|--------------|
| Bundle size (gzipped) | `vite build` + source-map-explorer | < 250KB | Build output ≤ 250KB |
| LCP | Lighthouse CI | < 2.5s | Score ≥ 90/100 |
| FCP | Lighthouse CI | < 1.0s | Score ≥ 90/100 |
| CLS | Lighthouse CI | < 0.1 | Score ≥ 90/100 |
| TTI | Lighthouse CI | < 3.0s | Score ≥ 90/100 |

### 6.6 QA Gates

| Gate | Entry Criteria | Exit Criteria | Owner |
|------|---------------|--------------|-------|
| QA-1 (Post-Sprint 2) | All Customer pages implemented | No critical bugs, all customer flows work | QA Lead |
| QA-2 (Post-Sprint 3) | Partner pages done | All partner CRUD operations functional, chart rendering correct | QA Lead |
| QA-3 (Pre-production) | All sprints complete, all tests pass | Zero P0/P1 bugs, performance targets met, accessibility audit passed | QA Lead + Tech Lead |

---

## 7. Phase 5 — Deployment & Release

### 7.1 Duration: Week 12–13

### 7.2 Environment Setup Sequence

| Step | Environment | Action | Command/Tool |
|------|------------|--------|-------------|
| 1 | Appwrite Cloud | Create project, verify backend via auto-setup script | `python3 auto_setup_appwrite.py` |
| 2 | Vercel | Connect repo, set env vars, deploy preview branch | Vercel Dashboard or CLI |
| 3 | Staging | Deploy from `staging` branch with staging env vars | `vercel --prod --scope salonpapa-staging` |
| 4 | Production | Deploy from `main` branch with prod env vars | `vercel --prod --scope salonpapa --confirm` |

### 7.3 Pre-Launch Checklist

| # | Item | Owner | Status |
|---|------|-------|--------|
| L1 | All QA gates passed (QA-1, QA-2, QA-3) | QA Lead | ☐ |
| L2 | Performance targets met (Lighthouse ≥ 90) | Tech Lead | ☐ |
| L3 | Accessibility audit passed (WCAG AA) | Designer + QA | ☐ |
| L4 | All stub hooks replaced with real Appwrite calls | Frontend Dev | ☐ |
| L5 | CORS configured on Appwrite (frontend domain whitelisted) | Backend Dev | ☐ |
| L6 | SSL/HTTPS enabled on hosting platform | DevOps | ☐ |
| L7 | Custom domain DNS configured and propagated | DevOps | ☐ |
| L8 | Error logging/alerting configured | Tech Lead | ☐ |
| L9 | Admin test user created in Appwrite | PM | ☐ |
| L10 | Demo data populated (salons, services, bookings) | Backend Dev | ☐ |
| L11 | Security scan completed (no high-severity issues) | QA Lead | ☐ |
| L12 | User acceptance testing signed off by stakeholders | PM + Designer | ☐ |

### 7.4 Release Notes Template

```
Release v{MAJOR}.{MINOR}.{PATCH} — {Date}

🚀 New Features:
- Customer booking flow (browse → select → book → confirm)
- Partner dashboard with KPIs, bookings CRUD, service management
- Admin platform overview with salon/user/bookings management
- Wallet + coupon system for prepaid payments
- Salon discovery with search, filters, and categories

🐛 Bug Fixes:
- None

⚡ Performance:
- Initial page load < 1.5s on mobile 4G
- Bundle size: {X}KB gzipped (target < 250KB)

📊 Test Coverage:
- Unit tests: {count}
- Integration tests: {count}
- E2E test paths: {count}
```

---

## 8. Phase 6 — Maintenance & Evolution

### 8.1 Support Model

| Tier | Scope | Response Time | Owner |
|------|-------|--------------|-------|
| P0 (Critical) | System down, data loss, security breach | < 1 hour | On-call DevOps |
| P1 (High) | Core feature broken, booking flow impacted | < 4 hours | Tech Lead |
| P2 (Medium) | Non-critical bug, missing edge case | < 24 hours | Assigned Dev |
| P3 (Low) | Cosmetic issue, enhancement request | Next sprint | PM backlog |

### 8.2 Post-Launch Roadmap

| Phase | Timeline | Features | Priority |
|-------|----------|---------|----------|
| **v1.1** | Month 2 | Push notifications, email confirmations, Stripe integration | P1 |
| **v1.2** | Month 3 | Native mobile apps (React Native Web), multi-language (i18n) | P2 |
| **v2.0** | Quarter 2 | AI-powered salon recommendations, loyalty tier system, partner analytics deep-dive | P2 |
| **v2.1** | Quarter 3 | Multi-branch salon support, team booking (book multiple stylists), POS API integrations | P3 |

### 8.3 Monitoring & Alerting

| Metric | Tool | Threshold | Alert |
|--------|------|-----------|-------|
| Uptime | App Cloudflare/UptimeRobot | < 99.9% for 5 min | Slack + Email |
| Error rate (frontend) | Browser console + sentry.io | > 1% of requests | Slack |
| API response time | Appwrite function logs | P95 > 2s | Slack |
| DB storage | Appwrite Console | > 80% capacity | Email |
| Lighthouse score | Lighthouse CI (per PR) | < 80 on any metric | PR comment |

### 8.4 Backup & Recovery

| Resource | Backup Strategy | Frequency | Retention |
|----------|----------------|-----------|----------|
| Appwrite DB | Appwrite automated backup + manual snapshot | Daily | 30 days |
| Frontend code | Git (GitHub/GitLab) with CI protection | Every commit | Permanent |
| Storage files | Appwrite cloud storage (auto-redundant) | — | — |

### 8.5 Incident Response Procedure

```
1. Detect: Monitoring alerts or user report
2. Assess: Classify severity (P0–P3), identify affected scope
3. Communicate: Notify team via Slack, update status page if P0/P1
4. Resolve: 
   - P0: Roll back to last known good deployment immediately
   - P1: Hotfix branch → quick review → deploy to staging → prod
   - P2/P3: Fix in current sprint or schedule
5. Verify: Post-fix monitoring for 30 minutes, confirm resolution
6. Document: Incident report within 24 hours (root cause + action items)
7. Prevent: Add test/catch to prevent recurrence
```

---

## 9. Project Timeline & Milestones

### 9.1 Gantt Summary (13 Weeks)

```
Week:  1   2   3   4   5   6   7   8   9   10  11  12  13
Phase: ──────────

Req    ██████████████████████▌
Design ████████████████▌
Dev      ████████████████████████████████████
QA                ██████████████████████████████████
Deploy                              ██████████████
Launch                                        ███
Support                                     ████████████████████
```

### 9.2 Milestone Table

| # | Milestone | Week | Deliverable | Gate |
|---|-----------|------|-------------|------|
| M1 | Requirements Sign-off | W1 | Signed PRD document | PM review |
| M2 | Design Complete | W3 | HLD + LLD documents approved | DR-1, DR-2, DR-3 |
| M3 | Customer Core Ready | W5 | Home, Search, Salon Detail, Booking Flow functional | QA-1 |
| M4 | All Features Built | W10 | 24 pages fully implemented, all CRUD operations working | Code review complete |
| M5 | QA Complete | W12 | Zero P0/P1 bugs, Lighthouse ≥ 90, WCAG AA passed | QA-3 |
| M6 | Staging Deployment | W12 | UAT environment ready with demo data | PM sign-off |
| M7 | Production Launch | W13 | Live on production domain, all monitoring active | Release checklist complete |

### 9.3 Detailed Timeline (Week-by-Week)

| Week | Phase | Activities | Deliverables | Stakeholder Review |
|------|-------|-----------|-------------|-------------------|
| **W1** | Requirements | Interviews, competitive analysis, scope definition | PRD document, user personas | PM reviews with stakeholders |
| **W2** | Design | Architecture design, DB schema, API contracts | HLD.md draft, data model | Tech Lead review |
| **W3** | Design | UI design, responsive specs, security model | LLD Part 1, LLD Part 2, flow charts | Design + QA review (DR-2) |
| **W4–5** | Dev Sprint 1 | Project setup, layout system, customer core pages | Home, Search, Salon, Booking Flow | PM demo at W5 end |
| **W6–7** | Dev Sprint 2 | Customer additional features | Bookings, Favorites, Wallet, Profile | QA-1 gate review |
| **W8–9** | Dev Sprint 3 | Partner dashboard full implementation | Dashboard home, bookings, services, staff, offers, reviews, settings | PM demo at W9 end |
| **W10** | Dev Sprint 4 | Admin platform full implementation | Admin home, salons, users, bookings, analytics | Tech Lead review |
| **W10–12** | QA + Polish | Testing (parallel with sprint 4), error handling, performance, accessibility | Test suite (~98 tests), Lighthouse scores | QA-2 gate review |
| **W11–12** | Dev Sprint 5 | Polishing, hardening, edge cases, skeleton states | All pages production-ready | QA-3 gate review |
| **W12** | Deploy Prep | Staging deploy, demo data, UAT | Staging environment live | PM UAT sign-off |
| **W13** | Launch | Production deploy, monitoring setup, incident response readiness | Live production system | Release meeting with stakeholders |

---

## 10. Resource Allocation & Team Structure

### 10.1 Team Roster

| Role | Count | Responsibilities | Est. Effort |
|------|-------|-----------------|------------|
| Project Manager | 1 | PRD, scope, stakeholder comms, UAT coordination | 60h (full engagement) |
| Tech Lead / Architect | 1 | Architecture design, code reviews, performance optimization | 80h (W1–3 design + W4–12 oversight) |
| Frontend Developer | 2 | All React/TypeScript pages, hooks, layouts, responsive design | 360h total (180h each, W4–12) |
| Backend Developer | 1 | Appwrite setup, auto-setup script, webhook functions, demo data | 40h (W1–3 + W12 staging) |
| UI/UX Designer | 1 | Design system, responsive specs, accessibility audit | 60h (W1–3 + W11–12) |
| QA Engineer | 1 | Test plan, E2E scripts, component tests, performance testing | 80h (W9–13 parallel) |
| DevOps | 0.5 (part-time) | CI/CD pipeline, hosting config, monitoring setup | 20h (W12–13) |

**Total estimated effort: ~700 hours (~6.5 person-months)**

### 10.2 Communication Plan

| Meeting | Frequency | Attendees | Duration | Purpose |
|---------|----------|-----------|----------|---------|
| Daily standup | Daily (async Slack) | Full team | 15 min | Progress blockers |
| Sprint planning | Start of each sprint | Dev team + PM | 60 min | Scope, estimation |
| Design review | End of W3 | Tech Lead + Designer + QA | 90 min | Architecture sign-off |
| Demo / show-and-tell | End of each sprint (W5, W7, W9, W10) | Team + PM | 60 min | Stakeholder feedback |
| QA review | W10, W12 | QA Lead + Tech Lead | 60 min | Bug triage, release readiness |
| Retrospective | End of each sprint | Full team | 45 min | Process improvement |

### 10.3 Tooling Stack

| Purpose | Tool | Configuration |
|---------|------|--------------|
| Code Repository | GitHub / GitLab | `main` branch protected, PR required |
| Project Management | Linear / Jira / Notion | Sprint boards, issue tracking |
| Design | Figma (if applicable) | Responsive wireframes, component library |
| Documentation | Markdown in-repo (`system-design/`) | Auto-linked from README.md |
| CI/CD | Vercel Integration (auto) | Per-branch preview, prod on main merge |
| Testing | Vitest + Playwright | Run on every PR push |
| Code Quality | ESLint + Prettier + tsc --noEmit | Pre-commit hooks via lint-staged |
| Monitoring | Appwrite logs + Lighthouse CI + Sentry | Real-time error tracking |

---

## 11. Risk Management

### 11.1 Risk Register

| # | Risk | Likelihood | Impact | Mitigation Strategy | Owner |
|---|------|-----------|--------|-------------------|-------|
| R1 | Appwrite backend limitations for complex queries (e.g., geospatial, real-time availability) | High | High | Prototype geo-search early; if blocked, evaluate custom API layer | Tech Lead |
| R2 | Scope creep from feature additions during development | High | Medium | Strict scope freeze at M1; all new features go to v1.1 backlog | PM |
| R3 | Design inconsistencies across responsive breakpoints | Medium | Medium | Component-first approach with mobile-first CSS; QA-3 gate for breakpoint testing | Designer |
| R4 | Third-party dependency updates breaking functionality | Medium | Low | Pin versions in package.json; weekly dependency audit | Tech Lead |
| R5 | Appwrite Cloud free tier limitations at scale | Medium | Medium | Plan migration path to self-hosted or higher tier from day 1 | Tech Lead + DevOps |
| R6 | Payment gateway integration complexity (Stripe/Razorpay webhooks, PCI compliance) | Low | High | Defer to v1.1; use stub hooks first; consult payment docs before implementation | Backend Dev |
| R7 | Team availability / turnover during 13-week timeline | Low | High | Cross-train frontend devs on all pages; document everything in system-design/ | PM + Tech Lead |
| R8 | UAT feedback requiring major architectural changes | Medium | High | Phased demos at W5, W7, W9 to catch misalignment early | PM |
| R9 | Performance targets not met (bundle size, LCP) | Medium | Medium | Early performance profiling; tree-shake unused Radix components; code-split routes | Tech Lead + Frontend |
| R10 | Security vulnerability in Appwrite or dependencies | Low | High | Regular security updates; OWASP dependency-check; rate limiting on all endpoints | DevOps + Backend |

### 11.2 Risk Response Matrix

| Risk Level | Response | Example |
|-----------|---------|---------|
| **Critical** (High Likelihood + High Impact) | Mitigate immediately, escalate to stakeholder | R1 — Appwrite limitations |
| **High** (Medium+ or High+) | Plan mitigation in current sprint; track weekly | R2, R7, R8 |
| **Medium** | Monitor; address if trend worsens | R3, R5, R9 |
| **Low** | Accept / watch | R4, R6, R10 |

---

## 12. Deliverables Checklist

### 12.1 Documents Produced (Current)

| # | Document | Location | Status |
|---|---------|----------|--------|
| D1 | PRD / Requirements (this document §3) | SDLC.md §3 | ✅ Complete |
| D2 | High-Level Design | `HLD.md` | ✅ Complete |
| D3 | Low-Level Design Part 1 (Module specs + DB schema) | `LLD_Part1.md` | ✅ Complete |
| D4 | Low-Level Design Part 2 (API contracts + algorithms + testing) | `LLD_Part2.md` | ✅ Complete |
| D5 | Flow Charts | `02-flow-charts.md` | ✅ Complete |
| D6 | Data Model & ERD | `03-data-model.md` | ✅ Complete |
| D7 | API Design | `04-api-design.md` | ✅ Complete |
| D8 | Component Architecture | `05-component-architecture.md` | ✅ Complete |
| D9 | Implementation Roadmap | `06-implementation-roadmap.md` | ✅ Complete |
| D10 | Deployment Guide | `deployment/deployment-guide.md` | ✅ Complete |
| D11 | Auto-Setup Script | `deployment/auto_setup_appwrite.py` | ✅ Complete |
| D12 | SDLC (this document) | `SDLC.md` | ✅ Complete |
| D13 | Index / README | `README.md` | ✅ Complete |

### 12.2 Deliverables by Phase

| Phase | Documents/Artifacts | Owner | Due Week |
|-------|-------------------|-------|---------|
| **Requirements** | PRD, user personas, competitive analysis, scope boundary, success metrics | PM | W1 |
| **Design** | HLD, LLD Part 1 + 2, flow charts (7), ERD, API contracts, component architecture, design review sign-offs | Tech Lead + Designer | W3 |
| **Implementation** | Source code (all 24 pages, layouts, hooks, ui/), auto-setup script, env configs, deployment scripts | Frontend Devs + Backend Dev | W10 |
| **Testing** | Unit tests (~28), integration tests (~22), E2E tests (~8), component tests (~40), performance audit (Lighthouse scores ≥ 90) | QA Lead | W12 |
| **Deployment** | Staging deploy, production deploy, env vars, monitoring setup, SSL/DNS config, release notes | DevOps + Tech Lead | W13 |

### 12.3 Quality Gates Summary

| Gate | Trigger | Criteria | Authority to Proceed |
|------|---------|---------|-------------------|
| G1 (Requirements → Design) | PRD signed off | All FR/NFR documented, stakeholder approval | PM |
| G2 (Design → Implementation) | Design reviews DR-1, DR-2, DR-3 approved | HLD + LLD complete, no blocking issues | Tech Lead + Designer |
| G3 (Sprint 1 → Sprint 2) | QA-1 passed | Customer core functional, no P0/P1 bugs | QA Lead |
| G4 (Sprint 2 → Sprint 3) | QA-2 passed | Partner pages functional, charts render correctly | QA Lead |
| G5 (Pre-production → Launch) | QA-3 + L1–L12 checklist complete | Zero P0/P1 bugs, Lighthouse ≥ 90, WCAG AA passed, staging UAT signed off | QA Lead + PM + Tech Lead |

---

## Appendix A: Glossary

| Term | Definition |
|------|-----------|
| BaaS | Backend-as-a-Service (Appwrite) |
| CLS | Cumulative Layout Shift — layout stability metric |
| CRM | Customer Relationship Management |
| E2E | End-to-end (test) |
| FCP | First Contentful Paint — performance metric |
| FR | Functional Requirement |
| HLD | High-Level Design document |
| KPI | Key Performance Indicator |
| LCP | Largest Contentful Paint — performance metric |
| LLD | Low-Level Design document |
| NFR | Non-Functional Requirement |
| PRD | Product Requirements Document |
| RBAC | Role-Based Access Control |
| SLA | Service Level Agreement |
| TTI | Time to Interactive — performance metric |
| UI/UX | User Interface / User Experience |
| UAT | User Acceptance Testing |
| WCAG | Web Content Accessibility Guidelines |

## Appendix B: Document Version History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 0.1 | 2026-12-10 | SalonPapa Dev Team | Initial SDLC creation |
