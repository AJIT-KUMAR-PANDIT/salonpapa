# 06 — Implementation Roadmap & Cross-Cutting Concerns

## 6.1 Integration Phases

### Phase 1: Backend Integration (MVP)
**Goal**: Replace all stub hooks with real Appwrite queries.

```
Priority  │ Hook to Implement      │ Affected Pages                    │ Effort
──────────┼───────────────────────┼───────────────────────────────────┼───────
 P0       │ useListCategories     │ Home                             │ 2h
 P0       │ useListSalons         │ Search, Home (nearby)             │ 3h
 P0       │ useGetSalon           │ SalonDetail                       │ 3h
 P0       │ useListSalonServices  │ SalonDetail                       │ 2h
 P0       │ useGetSalonTimeSlots  │ BookingFlow                       │ 3h
 P1       │ useCreateBooking      │ BookingFlow                       │ 4h
 P1       │ useListMyBookings     │ Bookings, BookingDetail           │ 3h
 P1       │ useGetBooking         │ BookingDetail                     │ 2h
 P1       │ useListNearbySalons   │ Home                              │ 3h
 P1       │ useListFeaturedSalons │ Home                              │ 2h
 P1       │ useListTrendingSalons │ Home                              │ 2h
 P2       │ useGetUserProfile     │ Profile                           │ 2h
 P2       │ useListFavorites      │ Favorites                         │ 3h
 P2       │ useGetWallet          │ Wallet                            │ 4h
```

### Phase 2: Partner Dashboard Features
**Goal**: Complete all stub partner pages.

| Page | Features to Implement | Est. Hours |
|------|----------------------|------------|
| Staff Management | CRUD staff, shift assignment, status toggle | 8h |
| Offers & Promotions | Create promo codes, set validity, discount types | 6h |
| Reviews | View ratings, reply to reviews, filter by date | 4h |
| Settings | Update salon info, hours, cover image, contact | 4h |

### Phase 3: Admin Platform Features
**Goal**: Complete all stub admin pages.

| Page | Features to Implement | Est. Hours |
|------|----------------------|------------|
| Salon Management | Approve/suspend salons, edit details | 6h |
| User Management | Filter by role, change roles, ban/delete | 6h |
| Bookings Oversight | Platform-wide booking view, filter by status | 4h |
| Analytics Dashboard | Revenue trends, user growth charts, conversion metrics | 8h |

### Phase 4: Payments & Notifications
**Goal**: Production-ready wallet and notification system.

- Stripe/Razorpay integration for wallet top-ups
- Payment confirmation webhooks
- Push notifications (booking confirmations, reminders)
- Email notifications (via Appwrite functions or SendGrid)

---

## 6.2 Cross-Cutting Concerns

### Authentication & Authorization
```
┌──────────────────────────────────────────────────────────────┐
│                   AUTH STRATEGY                              │
└──────────────────────────────────────────────────────────────┘

 Current: NO auth in the codebase (stub only)
 Proposed: Appwrite Auth (email/password + OTP)

 ┌──────────────┐     ┌──────────────┐     ┌──────────────┐
 │  Customer    │     │   Partner    │     │    Admin     │
 │  JWT / Session│────►│  JWT/Session │────►│  JWT/Session │
 └──────────────┘     └──────────────┘     └──────────────┘
        │                    │                    │
        ▼                    ▼                    ▼
 ┌─────────────────────────────────────────────────────────┐
 │              Route-Guard Middleware (to implement)       │
 │                                                          │
 │  /admin*   → requires role = 'admin'                     │
 │  /dashboard* → requires role = 'partner' + salon match   │
 │  /*        → requires valid session                      │
 └─────────────────────────────────────────────────────────┘

 Implementation approach:
 - Appwrite sessions checked on each route entry
 - Redirect to login if no valid session
 - Role-based access at layout dispatch level (AppRouter)
```

### State Management Strategy

```
┌──────────────────────────────────────────────────────────────┐
│              STATE MANAGEMENT ARCHITECTURE                    │
└──────────────────────────────────────────────────────────────┘

 Client-Side State (TanStack Query):
 ├─ Server state (salons, bookings, services) — QUERY CACHED
 ├─ Form state (search queries, booking step) — LOCAL useState
 └─ UI state (active tabs, selected filters) — LOCAL useState

 Local Component State (useState):
 │  • Booking flow: step (1/2), selectedDate, selectedTime
 │  • Search page: query string, activeFilter
 │  • Salon detail: isFavorite toggle
 │  • Favorites: filter pill selection

 TanStack Query Cache:
 ├─ Query keys: ['salons', ...], ['bookings', ...], ['profile', ...]
 ├─ Invalidation: after mutations (createBooking, updateProfile)
 ├─ Refetch policy: disabled on window focus (refetchOnWindowFocus: false)
 └─ Retry policy: disabled (retry: 0)

 No Redux/Zustand: app uses query-cache as the single source of truth.
```

### Styling & Theming

```
┌──────────────────────────────────────────────────────────────┐
│                   DESIGN SYSTEM                              │
└──────────────────────────────────────────────────────────────┘

 CSS Variables (Tailwind v4):
 ├─ --primary: Purple gradient (#7B3FE4 → #9B63FF)
 ├─ --secondary: Secondary accent color
 ├─ --destructive: Red/error state
 ├─ --muted, --foreground, --border: Neutral tones

 Gradients Used:
 ├─ Primary CTA: bg-gradient-to-r from-primary via-[#9B63FF] to-[#B784FF]
 ├─ Wallet Card: bg-gradient-to-br from-primary via-[#8C4BE8] to-[#B784FF]
 └─ Hero section: bg-gradient-to-b from-primary/10 via-primary/5 to-transparent

 Animation Patterns:
 ├─ Page transitions: animate-in fade-in duration-300/500
 ├─ Card hover: hover:shadow-md hover:border-primary/30 transition-all
 ├─ Button scale on press: active:scale-[0.99] (touched)
 └─ Skeleton loading: Skeleton component with pulse

 Glassmorphism:
 ├─ Headers: bg-white/95 backdrop-blur-xl
 ├─ Floating panels: bg-white/80 backdrop-blur-md
 └─ Sticky bars: sticky bottom-0 bg-white/95 backdrop-blur-md
```

### Performance Considerations

| Concern | Current State | Recommended |
|---------|--------------|-------------|
| Bundle size | All deps bundled (Radix primitives) | Tree-shake unused Radix components |
| Image loading | Static `/attached_assets/*` paths | Implement lazy loading + WebP |
| Data caching | TanStack Query with no retry | Add staleTime, gcTime for salon data |
| Skeleton screens | Present on most pages | Good UX pattern — keep during API integration |
| Mobile nav | CSS-only bottom tab bar | Consider react-native-web for mobile app |

---

## 6.3 Appwrite Backend Structure (Proposed)

```
Appwrite Project
├── Databases
│   └── salonpapa (db_id)
│       ├── users (collection)
│       │   ├── $id
│       │   ├── name, email, phone, photo_url
│       │   ├── role [customer|partner|admin]
│       │   ├── wallet_balance, loyalty_points
│       │   └── created_at, updated_at
│       │
│       ├── salons (collection)
│       │   ├── $id
│       │   ├── owner_id → users.$id
│       │   ├── name, address, cover_image_url
│       │   ├── rating_avg, review_count
│       │   ├── categories[] (array)
│       │   ├── hours_mon_fri, hours_sat, hours_sun
│       │   ├── website_url, phone, description
│       │   ├── status [active|pending|suspended]
│       │   └── created_at
│       │
│       ├── services (collection)
│       │   ├── $id
│       │   ├── salon_id → salons.$id
│       │   ├── name, category, price
│       │   ├── duration_minutes, status [active|inactive]
│       │   └── created_at
│       │
│       ├── staff (collection)
│       │   ├── $id
│       │   ├── salon_id → salons.$id
│       │   ├── name, role, status
│       │   └── created_at
│       │
│       ├── bookings (collection)
│       │   ├── $id
│       │   ├── user_id → users.$id
│       │   ├── salon_id → salons.$id
│       │   ├── status [pending|confirmed|in_progress|completed|cancelled]
│       │   ├── selected_date, selected_time_slot
│       │   ├── services[] (json: [{name, price, duration_minutes}])
│       │   ├── staff_assignment[] (json)
│       │   ├── subtotal, platform_fee, total_amount
│       │   ├── payment_method, payment_status
│       │   ├── created_at, cancelled_at
│       │   └── review_id ← reviews.$id (nullable)
│       │
│       ├── reviews (collection)
│       │   ├── $id
│       │   ├── user_id → users.$id
│       │   ├── salon_id → salons.$id
│       │   ├── booking_id → bookings.$id
│       │   ├── rating (1-5), comment
│       │   └── created_at
│       │
│       ├── favorites (collection)
│       │   ├── $id
│       │   ├── user_id → users.$id
│       │   ├── salon_id → salons.$id
│       │   └── created_at  (unique: [user_id, salon_id])
│       │
│       ├── wallets (collection)
│       │   ├── $id
│       │   ├── user_id → users.$id
│       │   ├── balance, loyalty_points
│       │   └── updated_at
│       │
│       ├── wallet_transactions (collection)
│       │   ├── $id
│       │   ├── wallet_id → wallets.$id
│       │   ├── description, amount (positive=credit, negative=debit)
│       │   ├── type [topup|booking|cashback|refund]
│       │   └── created_at
│       │
│       ├── coupons (collection)
│       │   ├── $id
│       │   ├── code (unique)
│       │   ├── title, discount_type [percentage|fixed]
│       │   ├── discount_value, max_uses, current_uses
│       │   ├── expires_at, active
│       │   └── created_at
│       │
│       ├── offers (collection)
│       │   ├── $id
│       │   ├── salon_id → salons.$id  (nullable = platform-wide)
│       │   ├── title, description
│       │   ├── coupon_code, discount_type, discount_value
│       │   ├── starts_at, ends_at
│       │   └── created_at
│       │
│       └── notifications (collection)
│           ├── $id
│           ├── user_id → users.$id
│           ├── title, body, type
│           ├── is_read
│           └── created_at
│
├── Storage
│   └── salonpapa-images
│       ├── salon-cover-images/
│       ├── salon-gallery-images/
│       ├── user-profile-photos/
│       └── service-images/
│
└── Functions (Cloud Functions)
    ├── booking-notifier     → send notification on booking status change
    ├── payment-webhook      → handle Stripe/Razorpay webhook events
    ├── salon-onboarding     → auto-create wallet + default services on signup
    └── analytics-aggregator → periodic aggregation for dashboard metrics
```

---

## 6.4 Project File Index (Complete)

```
salonpapa/
├── .env.example                    # Appwrite config template
├── package.json                    # React 19 + Vite 8 + TanStack Query + Wouter + Tailwind v4
├── tsconfig.json                   # TypeScript config
├── vite.config.ts                  # Vite build config
├── index.html                      # Entry HTML
│
├── src/
│   ├── main.tsx                    # React 19 createRoot mount
│   ├── App.tsx                     # Router + QueryClientProvider + layout dispatch
│   ├── index.css                   # Tailwind import + CSS variables
│   │
│   ├── lib/
│   │   ├── api-client.ts           # 14 custom hooks (all stubbed)
│   │   └── utils.ts                # cn() utility (clsx + tailwind-merge)
│   │
│   ├── components/
│   │   ├── CustomerLayout.tsx      # Customer chrome: header + bottom nav
│   │   ├── DashboardLayout.tsx     # Partner chrome: sidebar + top bar
│   │   ├── AdminLayout.tsx         # Admin chrome: dark sidebar + status bar
│   │   └── ui/                     # 50+ shadcn/ui primitives
│   │       ├── accordion.tsx
│   │       ├── alert-dialog.tsx
│   │       ├── avatar.tsx
│   │       ├── badge.tsx
│   │       ├── button.tsx
│   │       ├── calendar.tsx
│   │       ├── card.tsx
│   │       ├── dialog.tsx
│   │       ├── dropdown-menu.tsx
│   │       ├── form.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       ├── pagination.tsx
│   │       ├── popover.tsx
│   │       ├── scroll-area.tsx
│   │       ├── select.tsx
│   │       ├── separator.tsx
│   │       ├── sheet.tsx
│   │       ├── sidebar.tsx
│   │       ├── skeleton.tsx
│   │       ├── sonner.tsx
│   │       ├── spinner.tsx
│   │       ├── table.tsx
│   │       ├── tabs.tsx
│   │       ├── textarea.tsx
│   │       ├── toast.tsx
│   │       └── ... (15 more)
│   │
│   ├── hooks/
│   │   ├── use-mobile.tsx          # Responsive breakpoint hook
│   │   └── use-toast.ts            # Toast notification hook
│   │
│   └── pages/
│       ├── not-found.tsx           # 404 fallback
│       │
│       ├── customer/               # B2C — 12 pages
│       │   ├── home.tsx            # Hero, categories, nearby salons
│       │   ├── search.tsx          # Search + filters
│       │   ├── salon.tsx           # Salon detail (4 tabs)
│       │   ├── book.tsx            # Booking flow (2 steps)
│       │   ├── booking-success.tsx # Confirmation
│       │   ├── bookings.tsx        # My appointments list
│       │   ├── booking-detail.tsx  # Single booking + actions
│       │   ├── favorites.tsx       # Saved salons
│       │   ├── wallet.tsx          # Balance + coupons + history
│       │   ├── profile.tsx         # User info + settings links
│       │   ├── settings.tsx        # Edit details
│       │   └── notifications.tsx   # Notification list
│       │
│       ├── dashboard/              # B2B — 7 pages
│       │   ├── home.tsx            # KPIs + charts (RENDERED)
│       │   ├── bookings.tsx        # Booking management (RENDERED)
│       │   ├── services.tsx        # Service CRUD table (RENDERED)
│       │   ├── staff.tsx           # Staff management (STUB)
│       │   ├── offers.tsx          # Promotions (STUB)
│       │   ├── reviews.tsx         # Review management (STUB)
│       │   └── settings.tsx        # Salon settings (STUB)
│       │
│       └── admin/                  # B2A — 5 pages
│           ├── home.tsx            # Platform overview (RENDERED)
│           ├── salons.tsx          # Salon management (STUB)
│           ├── users.tsx           # User management (STUB)
│           ├── bookings.tsx        # Booking oversight (STUB)
│           └── analytics.tsx       # Analytics dashboard (STUB)
│
├── public/                         # Static assets
│   ├── favicon.svg                 # Logo icon
│   ├── logo.png                    # Full logo
│   └── attached_assets/            # Generated images
│
├── docs/                           # Project documentation
└── system-design/                  # ← THIS FOLDER
    ├── 01-system-overview.md       # Tech stack, architecture, design decisions
    ├── 02-flow-charts.md           # ASCII flow charts (7 diagrams)
    ├── 03-data-model.md            # ERD + entity field specs
    ├── 04-api-design.md            # REST endpoint catalogue + hooks mapping
    ├── 05-component-architecture.md# Component tree, page mapping, layouts
    └── 06-implementation-roadmap.md# Phases, auth, state, Appwrite structure
```
