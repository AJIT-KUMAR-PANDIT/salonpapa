# SALONPAPA — HIGH-LEVEL DESIGN (HLD)

---

## Document Information

| Field | Value |
|-------|-------|
| Project | SalonPapa — Salon Booking Marketplace Platform |
| Version | 1.0 |
| Date | 2026-12-10 |
| Status | Draft |
| Tech Stack | React 19, TypeScript, Vite 8, Tailwind CSS 4, TanStack Query, Wouter, Appwrite (BaaS), shadcn/ui (50+ components) |

---

## 1. Introduction

### 1.1 Purpose

SalonPapa is a **multi-tenant salon booking marketplace** that connects three distinct user roles:

- **Customers (B2C)** — Browse salons, search by service/location, book appointments, manage wallet, save favorites
- **Salon Partners (B2B)** — Manage services, staff schedules, bookings, promotions, and reviews for their salon
- **Super Admins (B2A)** — Platform oversight: approve salons, manage users, monitor revenue and analytics

This HLD captures the architectural blueprint: system context, component decomposition, deployment topology, cross-cutting concerns, and design decisions.

### 1.2 Scope

| In Scope | Out of Scope |
|----------|-------------|
| Web SPA (responsive, mobile-first) | Native mobile apps (iOS/Android) |
| Three-tenant routing & layouts | Real-time chat / in-app messaging |
| Booking lifecycle management | POS hardware integration |
| Wallet & coupon system | Loyalty redemption engine (data model ready, UI stub) |
| Dashboard analytics (charts) | Multi-language / i18n |
| Admin moderation & platform analytics | Email/SMS templates (will use Appwrite functions) |

### 1.3 Definitions & Acronyms

| Term | Definition |
|------|-----------|
| Tenant | A logical isolation boundary: Customer, Partner, or Admin |
| Stub Hook | Placeholder data-fetching hook returning empty data (current state of `api-client.ts`) |
| shadcn/ui | Component library built on Radix UI primitives |
| BaaS | Backend-as-a-Service (Appwrite) |
| KPI | Key Performance Indicator |

### 1.4 References

- [Vite Documentation](https://vitejs.dev/)
- [TanStack Query v5](https://tanstack.com/query/v5)
- [Wouter Router](https://github.com/molefrog/wouter)
- [Tailwind CSS v4](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com/)
- Appwrite `.env.example` (project config template)

---

## 2. Overall System Architecture

### 2.1 System Context Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        EXTERNAL SYSTEMS                                 │
│                                                                         │
│  ┌──────────────┐   ┌──────────────┐   ┌──────────────────────────┐   │
│  │ Payment      │   │ Email/       │   │ Photo / Avatar           │   │
│  │ Gateway      │   │ Notification │   │ Provider (DiceBear)      │   │
│  │ (Stripe/     │   │ (Appwrite    │   │                          │   │
│  │  Razorpay)   │   │  Functions)  │   │                          │   │
│  └──────┬───────┘   └──────┬───────┘   └──────────┬───────────────┘   │
│         │                  │                        │                   │
└─────────┼──────────────────┼────────────────────────┼───────────────────┘
          │                  │                        │
┌─────────▼──────────────────▼────────────────────────▼───────────────────┐
│                          SALONPAPA PLATFORM                              │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐  │
│  │                    SalonPapa Web Application (Client)              │  │
│  │                                                                    │  │
│  │  ┌─────────────┐  ┌──────────────┐  ┌─────────────────────────┐  │  │
│  │  │ Customer     │  │ Partner      │  │ Super Admin             │  │  │
│  │  │ App          │  │ Dashboard    │  │ Platform Console        │  │  │
│  │  │ (12 pages)   │  │ (7 pages)    │  │ (5 pages)               │  │  │
│  │  └──────────────┘  └──────────────┘  └─────────────────────────┘  │  │
│  │                                                                    │  │
│  │  ┌──────────────────────────────────────────────────────────────┐  │  │
│  │  │              Shared Infrastructure Layer                     │  │  │
│  │  │  • Wouter Router  • TanStack Query  • shadcn/ui (50+)       │  │  │
│  │  │  • React Hook Form  • Framer Motion   • Recharts             │  │  │
│  │  └──────────────────────────────────────────────────────────────┘  │  │
│  └────────────────────────────────────────────────────────────────────┘  │
│                                   │                                      │
└───────────────────────────────────┼──────────────────────────────────────┘
                                    │ REST / Appwrite SDK
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         BACKEND INFRASTRUCTURE                           │
│                                                                          │
│  ┌──────────────────┐   ┌───────────────┐   ┌───────────────────────┐  │
│  │ Appwrite Auth    │   │ Appwrite DB   │   │ Appwrite Storage      │  │
│  │ • Email/Password │   │ • 11          │   │ • Salon images        │  │
│  │ • OTP            │   │   collections │   │ • User photos         │  │
│  │ • Session mgmt   │   │               │   │ • Service media       │  │
│  └──────────────────┘   └───────────────┘   └───────────────────────┘  │
│                                                                          │
│  ┌──────────────────┐   ┌───────────────┐                              │
│  │ Appwrite         │   │ Cloud         │                              │
│  │ Functions        │   │ Functions     │                              │
│  │ • Booking notif. │   │ • Payment     │                              │
│  │ • Salon onboard  │   │   webhook     │                              │
│  └──────────────────┘   └───────────────┘                              │
└──────────────────────────────────────────────────────────────────────────┘
```

### 2.2 Architectural Style

| Aspect | Choice | Rationale |
|--------|--------|-----------|
| Architecture pattern | **Client-server SPA** with BaaS backend | Rapid development, built-in auth/DB/storage |
| Frontend framework | **React 19 + TypeScript** | Type safety, large ecosystem, concurrent features |
| Routing strategy | **Wouter** (file-less `<Route>`) | Minimal bundle, simple layout-based routing |
| State management | **TanStack Query v5** only | Server state caching; no Redux/Zustand needed |
| Styling | **Tailwind CSS 4** + shadcn/ui | Utility-first, accessible primitives, glassmorphism support |
| Backend | **Appwrite** (BaaS) | Auth, Firestore-like DB, Storage, Cloud Functions — single vendor |
| Charts | **Recharts** | React-native charting library |
| Animations | **Framer Motion** | Declarative animations, page transitions |

### 2.3 Tenant Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                       TENANT ISOLATION MODEL                         │
└─────────────────────────────────────────────────────────────────────┘

 Route Prefix → Layout Wrapper → Role Validation → Page Set

 /admin/*     → AdminLayout    → role === 'admin'          5 pages
/dashboard/* → DashboardLayout→ role === 'partner'        7 pages
/(root)      → CustomerLayout → role === 'customer'       12 pages

Note: Role validation at AppRouter level (currently stubbed).
Actual enforcement will use Appwrite session + user role check.
```

### 2.4 Component Decomposition

```
SalonPapa Application
│
├── Presentation Layer (React Components)
│   ├── Layout Components (3)
│   │   ├── CustomerLayout.tsx      — Bottom tab nav + fixed header
│   │   ├── DashboardLayout.tsx     — Partner sidebar + top bar
│   │   └── AdminLayout.tsx         — Dark sidebar + status indicator
│   │
│   ├── Page Components (24)
│   │   ├── Customer Pages (12)     — B2C user journeys
│   │   ├── Dashboard Pages (7)     — Partner operations
│   │   └── Admin Pages (5)         — Platform governance
│   │
│   └── UI Component Library (50+)  — shadcn/ui primitives
│       ├── Form: input, select, checkbox, radio-group, switch...
│       ├── Data display: table, badge, card, carousel...
│       ├── Overlays: dialog, sheet, popover, dropdown-menu...
│       ├── Feedback: toast, sonner, spinner, progress...
│       └── Navigation: tabs, breadcrumb, pagination...
│
├── Business Logic Layer (Hooks + Utils)
│   ├── API Hooks (14 stubs in api-client.ts)
│   │   ├── useListCategories       — Get service categories
│   │   ├── useListNearbySalons     — Geospatial salon search
│   │   ├── useListTrendingSalons   — Trending salons data
│   │   ├── useListFeaturedSalons   — Featured salon feed
│   │   ├── useListSalons           — Full-text + category search
│   │   ├── useGetSalon             — Salon detail by ID
│   │   ├── useListSalonServices    — Service menu by salon
│   │   ├── useGetSalonTimeSlots    — Availability by date
│   │   ├── useCreateBooking        — Book appointment (mutation)
│   │   ├── useListMyBookings       — Customer bookings list
│   │   ├── useGetBooking           — Booking detail by ID
│   │   ├── useGetUserProfile       — Current user profile
│   │   ├── useListFavorites        — Saved salons
│   │   └── useGetWallet            — Wallet balance + history
│   │
│   ├── Custom Hooks (2)
│   │   ├── use-mobile.tsx          — Responsive breakpoint observer
│   │   └── use-toast.ts            — Global toast notification dispatch
│   │
│   └── Utilities (1)
│       └── utils.ts                — cn() class merger (clsx + tw-merge)
│
├── Data Layer (TanStack Query Client)
│   ├── QueryClient configuration
│   │   ├── retry: false             — No automatic retries
│   │   └── refetchOnWindowFocus: false — Manual refetch only
│   │
│   └── Cache keys (proposed)
│       ├── ['salons', query]       — Salon listings
│       ├── ['salon', id]           — Single salon detail
│       ├── ['bookings', filters]   — Booking lists
│       ├── ['booking', id]         — Individual booking
│       ├── ['profile']             — User profile
│       ├── ['favorites']           — Saved salons
│       └── ['wallet']              — Wallet data
│
└── Configuration Layer
    ├── .env.example                — Appwrite project config template
    ├── vite.config.ts              — Vite build + plugin config
    ├── tsconfig.json               — TypeScript compiler options
    ├── tailwind.config (v4)        — Design tokens, gradients, animations
    └── components.json             — shadcn/ui configuration
```

---

## 3. Deployment Architecture

### 3.1 Deployment Topology

```
┌─────────────────────────────────────────────────────────────┐
│                     CLIENT DEPLOYMENT                        │
│                                                              │
│  Vite Build Output (static files)                           │
│  ├── index.html                                             │
│  ├── assets/*.js, *.css                                     │
│  └── public/* (images, logo)                                │
│                                                              │
│  Hosted On:                                                 │
│  • Production → Vercel / Netlify / Cloudflare Pages        │
│  • Staging    → Same platform with CI branch trigger       │
│                                                              │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                   BACKEND (Appwrite)                         │
│                                                              │
│  Managed Service (Hosted on Appwrite Cloud or Self-Hosted)  │
│  ├── Auth Server        → User authentication & sessions   │
│  ├── Database           → Firestore-like document DB       │
│  ├── Storage            → File/object storage              │
│  ├── Functions          → Cloud functions (Node.js)        │
│  └── Graphql/REST API   → REST endpoints for all resources │
│                                                              │
┌─────────────────────────────────────────────────────────────┐
│                   EXTERNAL SERVICES                          │
│                                                              │
│  • Payment Gateway  → Stripe / Razorpay                    │
│  • Avatar Service   → DiceBear API (dicebear.com)          │
│  • Email            → Appwrite Functions → SendGrid/Mailgun │
└─────────────────────────────────────────────────────────────┘
```

### 3.2 Environments

| Environment | Frontend URL | Backend | Purpose |
|------------|-------------|---------|---------|
| Development | `localhost:5173` | Local Appwrite instance | Feature development |
| Staging | `staging.salonpapa.com` | Appwrite Cloud (staging project) | QA, UAT |
| Production | `app.salonpapa.com` | Appwrite Cloud (production project) | Live customers |

### 3.3 CI/CD Pipeline

```
Developer → Git Push → GitHub Actions / Vercel Integration → Build & Deploy

Pipeline Steps:
1. lint (ESLint)
2. typecheck (tsc --noEmit)
3. build (vite build)
4. deploy (auto-preview per branch, production on main merge)
```

---

## 4. Data Flow Architecture

### 4.1 Request/Response Flow

```
┌──────────────┐     ┌───────────────┐     ┌───────────────┐     ┌──────────────┐
│  React       │     │  TanStack     │     │  Appwrite     │     │  External    │
│  Component   │────►│  Query        │────►│  REST API     │────►│  Services    │
│              │     │  Cache Layer  │     │  / SDK        │     │              │
└──────────────┘     └───────────────┘     └───────────────┘     └──────────────┘
       ▲                    │                        │                    │
       │               ┌────▼────┐               ┌───▼───┐              │
       │  ◄──── Cache Hit ──►  │   Cache Miss    │       │              │
       │     (0 RTT)          ▼                   │       │              │
       │                    [Query Cache]        [DB] [Storage]          │
       │                                              ▲                  │
       │                              ◄───────────────┼──────────────────┘
       │                              Data written by │ Cloud Functions
       │                                 other users  │ (booking notifier,
       │                                                │  payment webhook)
       └────────────────────────────────────────────────┘
                     UI re-renders via React state update
```

### 4.2 Booking Flow — End-to-End Data Flow

```
Customer Browser                          Server / Backend
──────────────                            ──────────────

1. Customer selects date & time
   │                                        2. GET /salons/:id/time-slots?date=
   │  ◄─────────────────────────────────────┤
   │  Available slots response              │
   │                                        3. DB query: bookings WHERE salon=X AND date=Y
   │                                        4. Return available time from (max_staff - existing_bookings)
   │
5. Customer confirms payment
   │                                        6. POST /bookings
   │    {                                  │
   │      salonId, serviceIds,             │──► 7. DB: INSERT INTO bookings
   │      date, timeSlot,                   │     - status = 'pending'
   │      paymentMethod                     │     - return booking.id
   │    }                                   │
   │                                        8. Payment Gateway call (if wallet insufficient)
   │ ◄──────────────────────────────────────┤
   │    {bookingId, status}                 │
   │                                        9. Appwrite Function: send confirmation email/SMS
   │                                       10. Update salon availability cache
```

---

## 5. Cross-Cutting Concerns

### 5.1 Security Architecture

| Concern | Strategy | Implementation |
|---------|----------|---------------|
| **Authentication** | Appwrite Auth (email/password + OTP) | Session cookies + JWT tokens |
| **Authorization** | Role-based access control (RBAC) | Customer, Partner, Admin roles enforced at layout dispatch level |
| **Data protection** | Appwrite collection-level security rules | Per-collection read/write permissions based on user role |
| **XSS prevention** | React's built-in escaping + sanitize all user input | No dangerouslySetInnerHTML for user data |
| **CSRF protection** | Appwrite's built-in CSRF tokens | Via session mechanism |
| **Payment security** | PCI-DSS compliant gateway (Stripe/Razorpay) | No card data touches our servers |
| **File uploads** | Appwrite Storage with size/type validation | Max 5MB, image MIME types only |

### 5.2 Performance Strategy

| Concern | Target | Approach |
|---------|--------|----------|
| **LCP (Largest Contentful Paint)** | < 2.5s | Preload hero images, CDN for static assets, code-split routes |
| **FCP (First Contentful Paint)** | < 1.0s | Minimal bundle (~150KB gzipped), server-side critical CSS via Tailwind purge |
| **CLS (Cumulative Layout Shift)** | < 0.1 | Fixed dimensions on images/skeletons, CSS containment |
| **TTI (Time to Interactive)** | < 3.0s | TanStack Query cache persistence, optimistic UI updates |
| **Bundle size** | < 250KB initial | Lazy-load route components with dynamic imports |

### 5.3 Accessibility Strategy

- All UI components built on **Radix UI** (unstyled, fully accessible primitives)
- Focus management via Radix focus traps
- ARIA attributes from shadcn/ui defaults
- Color contrast ratios meeting WCAG AA (via Tailwind color palette)
- Keyboard navigation support for all interactive elements

### 5.4 Error Handling Strategy

| Layer | Mechanism | Example |
|-------|-----------|---------|
| **Frontend** | TanStack Query error states + `onError` callbacks | Show toast on mutation failure |
| **Frontend** | Skeleton loading states | All pages have skeleton fallbacks |
| **Backend** | Appwrite error codes (401, 403, 404, 500) | Translate to user-friendly messages |
| **Network** | retry: 0 (no automatic retries — manual refetch) | User clicks again or component remounts |

### 5.5 Logging & Monitoring

| Layer | Tool | Purpose |
|-------|------|---------|
| Frontend | Browser console + TanStack Query devtools | Debug query states, cache |
| Backend | Appwrite logs (Functions) | Error tracking for cloud functions |
| Analytics | Platform analytics page (charts) | Revenue, user growth, conversion metrics |
| Error alerts | Toast notifications (sonner) | Real-time user feedback |

---

## 6. Design Decisions & Trade-offs

### D1: Why Wouter over React Router?

**Decision**: Use Wouter for routing.

| Factor | Wouter | React Router |
|--------|--------|-------------|
| Bundle size | ~2KB gzipped | ~13KB gzipped |
| API surface | Minimal `<Route>/<Link>` | Complex loaders, actions, navigators |
| Layout nesting | Basic | Advanced (nested routes) |
| Ecosystem maturity | Smaller | Larger |

**Trade-off**: Limited nested route support vs smaller bundle. For a 24-page SPA with simple path matching, Wouter is sufficient.

### D2: Why TanStack Query over Redux/Zustand?

**Decision**: TanStack Query as the sole state management layer.

- Server state ≠ client state; TanStack Query handles caching, deduplication, background refetch, pagination
- No need for a separate global store (Redux/Zustand) since there's no complex cross-component client state
- All forms use React Hook Form (local state) — pattern of least surprise

### D3: Why Appwrite over Custom Backend?

**Decision**: Appwrite BaaS for MVP and early production.

| Factor | Appwrite | Custom (Node/Express + Postgres) |
|--------|----------|----------------------------------|
| Time to market | Days (auth + DB + storage built-in) | Weeks to months |
| Team size | 1-2 frontend devs sufficient | Requires backend engineer |
| Scaling | Managed, horizontal | Custom infrastructure needed |
| Cost | Free tier generous | Infra costs (DB, auth service, etc.) |
| Flexibility | Limited to Appwrite features | Unlimited |

**Trade-off**: Vendor lock-in vs rapid development. Can migrate to custom backend later by replacing the `api-client.ts` layer without touching UI components.

### D4: Why shadcn/ui over MUI/Ant Design?

**Decision**: shadcn/ui for maximum design control and customization.

- **Copy-and-edit model** — own the code, customize freely
- **Tailwind CSS native** — consistent with project's design system
- **Radix UI primitives** — accessibility built in
- **No forced styling** — unlike MUI/Ant Design which have opinionated defaults

---

## 7. Application Architecture Summary

### 7.1 Technology Stack Summary

| Layer | Technology | Version Constraint | Purpose |
|-------|-----------|-------------------|---------|
| Framework | React | 19.2.7 | UI library |
| Language | TypeScript | — | Type safety |
| Build | Vite | 8.1.5 | Dev server + bundler |
| Routing | Wouter | ^3.10.0 | Client-side routing |
| Data Fetching | TanStack Query | 5.101.2+ | Server state management |
| Styling | Tailwind CSS | 4.3.3 | Utility-first CSS |
| UI Primitives | shadcn/ui (Radix) | — | Accessible components |
| Forms | React Hook Form + Zod | ^7.81.0 + 4.4.3 | Validation |
| Charts | Recharts | ^3.9.2+ | Analytics dashboards |
| Animation | Framer Motion | 12.42.2 | Page/component transitions |
| Icons | Lucide React | 1.24.0 + react-icons | Icon system |
| Backend | Appwrite (BaaS) | — | Auth, DB, Storage, Functions |

### 7.2 File Organization (Logical)

```
salonpapa/
├── src/
│   ├── main.tsx                  ← Entry point (React 19 createRoot)
│   ├── App.tsx                   ← Router + QueryClientProvider
│   ├── index.css                 ← Tailwind base styles
│   │
│   ├── lib/
│   │   ├── api-client.ts         ← 14 data-fetching hooks (stubbed)
│   │   └── utils.ts              ← cn() class merger
│   │
│   ├── components/
│   │   ├── CustomerLayout.tsx    ← B2C chrome (header + bottom nav)
│   │   ├── DashboardLayout.tsx   ← Partner chrome (sidebar)
│   │   ├── AdminLayout.tsx       ← Admin chrome (dark sidebar)
│   │   └── ui/                   ← 50+ shadcn/ui components
│   │
│   ├── hooks/
│   │   ├── use-mobile.tsx        ← Responsive breakpoint observer
│   │   └── use-toast.ts          ← Toast notification dispatch
│   │
│   └── pages/
│       ├── not-found.tsx         ← 404 fallback
│       ├── customer/             ← B2C (12 pages)
│       ├── dashboard/            ← B2B (7 pages, 4 rendered, 3 stubs)
│       └── admin/                ← B2A (5 pages, 1 rendered, 4 stubs)
│
├── public/                       ← Static assets (images, logo)
├── docs/                         ← Project documentation
├── system-design/                ← HLD + LLD documents
└── .env.example                  ← Appwrite config template
```
