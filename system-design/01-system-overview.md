# SalonPapa — System Design Document

## 1. System Overview

SalonPapa is a **three-tenant marketplace platform** for booking beauty & salon services. It connects three distinct user roles:

| Role | Route Prefix | Description |
|------|-------------|-------------|
| **Customer** (B2C) | `/` (root) | Browse salons, search, book appointments, manage wallet, favorites, profile |
| **Salon Partner** (B2B) | `/dashboard/*` | Manage services, staff, bookings, offers, reviews — salon operations portal |
| **Super Admin** (B2A) | `/admin/*` | Platform-wide oversight: salons, users, bookings, analytics |

### 1.1 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend Framework | React 19 + TypeScript |
| Build Tool | Vite 8 |
| Routing | Wouter (file-less `<Route>` based) |
| Data Fetching / Cache | TanStack Query v5 (`@tanstack/react-query`) |
| Styling | Tailwind CSS v4 + `tw-animate-css` |
| UI Components | shadcn/ui (Radix UI primitives) |
| Form Validation | React Hook Form + Zod v4 |
| Charts / Analytics | Recharts |
| Animations | Framer Motion (`framer-motion`) |
| Backend (planned) | Appwrite (Firestore-like BaaS) — `.env.example` exposes Appwrite endpoints |
| Payment (planned) | Stripe / Razorpay (wallet flow implies prepaid wallet model) |
| Icons | Lucide React + React Icons |

### 1.2 Key Design Decisions

- **Layout-based routing**: A single `AppRouter` inspects the current location and dispatches to one of three layout-routers (`CustomerRouter`, `DashboardRouter`, `AdminRouter`).
- **Hooks-first API client**: All data fetching is abstracted into custom hooks (`useListSalons`, `useCreateBooking`, etc.) in `src/lib/api-client.ts` — currently stubbed with mock data, ready for Appwrite or REST backend integration.
- **Mobile-first responsive**: Customers use a bottom tab bar on `< md` and desktop nav on `>= md`. Partners and Admin get sidebar layouts on desktop and sheet menus on mobile.
- **Three visual themes**: Each tenant has its own layout design (customer = light with gradient accents; partner = white sidebar; admin = dark navy `#111827` sidebar).

---

## 2. High-Level Architecture

```
┌──────────────────────────────────────────────────────────────────────┐
│                          CLIENT (Browser)                           │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │                    React SPA (Vite Bundled)                  │   │
│  │                                                              │   │
│  │  ┌─────────────────┐                                         │   │
│  │  │   Wouter Router │────────► location.startsWith('/admin') │   │
│  │  │                 │────────► location.startsWith('/dash…') │   │
│  │  └───────┬─────────┘────────► default (customer)            │   │
│  │          │                                                    │   │
│  │  ┌───────▼─────────┐    ┌──────────────┐   ┌─────────────┐ │   │
│  │  │ CustomerLayout │    │ Dashboard…   │   │ Admin…      │ │   │
│  │  │ ◄► Bottom Nav  │    │ ◄► Sidebar   │   │ ◄► Sidebar  │ │   │
│  │  │ ◄► Fixed Header│    │ ◄► Top Header│   │ ◄► Top HDR  │ │   │
│  │  └───────┬─────────┘    └──────┬───────┘   └──────┬──────┘ │   │
│  │          │                     │                    │        │   │
│  │  ┌───────▼─────────────────────▼────────────────────▼───────┐│   │
│  │  │              TanStack Query (React Query)               ││   │
│  │  │         Cache layer: queries, mutations, optimistic     ││   │
│  │  └───────┬─────────────────────────────────────────────────┘│   │
│  │          │                                                    │   │
│  │  ┌───────▼─────────────────────────────────────────────────┐│   │
│  │  │              api-client.ts (Hook Layer)                 ││   │
│  │  │  useListSalons  useGetSalon  useCreateBooking …         ││   │
│  │  └───────┬─────────────────────────────────────────────────┘│   │
│  │          │ HTTP / REST / GraphQL                             │   │
│  └──────────┼───────────────────────────────────────────────────┘   │
│             │                                                         │
└─────────────┼─────────────────────────────────────────────────────────┘
              │
    ┌─────────▼──────────┐     ┌───────────────────┐
    │  Appwrite Backend  │     │  Payment Gateway   │
    │  (Auth, DB, Storage│     │  (Stripe/Razorpay) │
    └────────────────────┘     └────────────────────┘
```

### Tenant Isolation Summary

Each tenant's routes are isolated into a **layout wrapper** that controls chrome (header/sidebar/nav) and the child routes render only content.

| Concern | Customer | Dashboard Partner | Admin |
|---------|----------|-------------------|-------|
| Layout | `CustomerLayout.tsx` | `DashboardLayout.tsx` | `AdminLayout.tsx` |
| Nav style | Mobile bottom tabs + desktop links | Sidebar (md+) / Sheet (mobile) | Dark sidebar (md+) / Sheet (mobile) |
| Header | Fixed top, logo+search+avatar | Top bar with notifications+profile | Sub-header with status indicator |
| Navigation | 6 items: Home/Search/Bookings/Saved/Wallet/Profile | 7 items: Overview/Bookings/Services/Staff/Offer/Reviews/Settings | 5 items: Platform/Salons/Users/Bookings/Analytics |
