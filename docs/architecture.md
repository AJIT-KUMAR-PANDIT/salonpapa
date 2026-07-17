# Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        SalonPapa                            │
│                                                             │
│  ┌──────────────┐  ┌────────────────┐  ┌────────────────┐  │
│  │  Customer App │  │ Salon Dashboard│  │  Super Admin   │  │
│  │  (path: /)    │  │ (/dashboard/*) │  │  (/admin/*)    │  │
│  └──────┬───────┘  └───────┬────────┘  └───────┬────────┘  │
│         │                  │                    │           │
│         └──────────────────┴────────────────────┘           │
│                            │                                │
│                    React + Vite SPA                         │
│                    TanStack Query                           │
│                    Generated API Hooks                      │
│                            │                                │
└────────────────────────────┼────────────────────────────────┘
                             │ HTTP /api/*
                ┌────────────▼────────────┐
                │   Express 5 API Server  │
                │   (artifacts/api-server) │
                │                         │
                │  Routes:                │
                │  /api/categories        │
                │  /api/salons/*          │
                │  /api/bookings/*        │
                │  /api/reviews           │
                │  /api/user/*            │
                │  /api/salon/*           │
                │  /api/admin/*           │
                └────────────┬────────────┘
                             │
                ┌────────────▼────────────┐
                │    PostgreSQL Database   │
                │    (Drizzle ORM)         │
                │                         │
                │  Tables:                │
                │  users, salons           │
                │  services, staff         │
                │  bookings, reviews       │
                │  gallery, offers         │
                │  favorites, notifications│
                │  wallet_transactions     │
                └─────────────────────────┘
```

## Data Flow

### Customer Booking Flow
```
Customer opens app
  → Home screen loads featured/nearby salons (useListFeaturedSalons, useListNearbySalons)
  → Customer taps salon card
  → Salon profile loads (useGetSalon, useListSalonServices, useListSalonStaff)
  → Customer selects services + staff
  → Date picker → Time slots load (useGetSalonTimeSlots)
  → Booking summary → Payment
  → useCreateBooking mutation → POST /api/bookings
  → Success screen with appointment card
```

### Salon Owner Flow
```
Owner logs in → Salon Dashboard
  → Dashboard stats (useGetSalonDashboard) → GET /api/salon/dashboard
  → Bookings management (useListSalonBookings, useUpdateSalonBooking)
  → Services CRUD (useListMyServices, useCreateService, useUpdateService, useDeleteService)
  → Staff management (useListMyStaff, useCreateStaffMember, ...)
  → Settings (useGetSalonSettings, useUpdateSalonSettings)
```

### Super Admin Flow
```
Admin logs in → Admin Dashboard
  → Platform stats (useGetAdminDashboard) → GET /api/admin/dashboard
  → Salon management (useAdminListSalons, useAdminUpdateSalon)
  → Analytics (useGetAdminAnalytics) → GET /api/admin/analytics
```

## Monorepo Structure

```
salonpapa/
├── artifacts/
│   ├── api-server/          # Express API server
│   │   └── src/
│   │       ├── routes/      # One file per domain
│   │       ├── lib/         # Shared utilities
│   │       └── app.ts
│   └── salonpapa/           # React frontend
│       └── src/
│           ├── pages/       # Route components
│           ├── components/  # Shared UI components
│           └── lib/         # Utilities
├── lib/
│   ├── api-spec/            # OpenAPI spec + Orval config
│   │   └── openapi.yaml     # Source of truth for API contracts
│   ├── api-client-react/    # Generated React Query hooks
│   ├── api-zod/             # Generated Zod schemas
│   └── db/                  # Drizzle schema + client
│       └── src/schema/
└── docs/                    # This documentation
```

## Role System

The app supports three roles stored on the `users` table:

| Role | Access | Portal |
|------|--------|--------|
| `customer` | Browse, book, profile | Customer App |
| `salon_owner` | Manage their salon | Salon Dashboard |
| `admin` | Platform management | Super Admin |

> **Note:** The current implementation uses a mock user (ID: `user-001`) and mock salon (ID: `salon-001`). Authentication will be connected via Appwrite — see the [Appwrite Integration Guide](./appwrite-integration.md).

## API Contract

The API contract is defined in `lib/api-spec/openapi.yaml`. This is the **single source of truth** for all endpoints.

After any change to the spec:
```bash
pnpm --filter @workspace/api-spec run codegen
```

This regenerates:
- `lib/api-client-react/src/generated/api.ts` — React Query hooks for the frontend
- `lib/api-zod/src/generated/api.ts` — Zod validation schemas for the backend
