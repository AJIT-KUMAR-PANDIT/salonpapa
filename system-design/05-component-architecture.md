# 05 — Component Architecture & Page Mapping

## 5.1 UI Component Library (src/components/ui/)

**50+ shadcn/ui primitives** built on Radix UI:

```
Layout Primitives          Form & Input            Overlays & Popovers
─────────────────────      ─────────────────       ────────────────────
accordion                  checkbox                  dialog
alert                      field                      drawer
alert-dialog               form                       dropdown-menu
aspect-ratio               input                      hover-card
avatar                     input-group                menubar
badge                      input-otp                  navigation-menu
breadcrumb                 label                      pagination
button                     radio-group              popover
calendar                   select                     progress
carousel                   sheet                      resizable
command                    sidebar                    scroll-area
collapsible                skeleton                   separator
context-menu               slider                     switch
dialog                     sonner (toast)             table
drawer                     spinner                    tabs
dropdown-menu              switch                     textarea
hover-card                 toast                      toggle
input                      tooltip                    toggle-group
```

---

## 5.2 Page Component Mapping

### Customer Pages (12 pages)

| Route | Component File | Key Hooks Used | Key UI Components | Core Functionality |
|-------|---------------|----------------|-------------------|-------------------|
| `/` | `pages/customer/home.tsx` | `useListCategories`, `useListNearbySalons`, `useListTrendingSalons`, `useListFeaturedSalons` | Input, Button, Skeleton, Link | Hero search, category grid (mobile horizontal / desktop grid), featured banner, nearby salons carousel+grid |
| `/search` | `pages/customer/search.tsx` | `useListSalons` | Input, Badge, Skeleton | Full-text search, category filter pills, salon result cards |
| `/salon/:id` | `pages/customer/salon.tsx` | `useGetSalon`, `useListSalonServices` | Tabs, Badge, Button, Skeleton, Card | Salon info (rating, address), tabbed content (Services/About/Gallery/Reviews), service list with Book CTA |
| `/salon/:id/book` | `pages/customer/book.tsx` | `useGetSalonTimeSlots`, `useCreateBooking` | Calendar, Button, Skeleton | **2-step flow**: Step 1 — date picker + time slot grid; Step 2 — booking summary + payment method selection |
| `/booking/success` | `pages/customer/booking-success.tsx` | — | Button, Link | Confirmation display, next steps |
| `/bookings` | `pages/customer/bookings.tsx` | `useListMyBookings` | Tabs, Badge, Skeleton | Tabbed list (Upcoming/Completed/Cancelled), salon booking cards with calendar/time/date metadata |
| `/bookings/:id` | `pages/customer/booking-detail.tsx` | `useGetBooking` | Badge, Button | Booking status card, salon info with directions/call, services breakdown, cancel/reschedule CTAs |
| `/favorites` | `pages/customer/favorites.tsx` | `useListFavorites` | Button, Skeleton | Saved salons grid with filter pills (All/Nearby/Recently Viewed) |
| `/wallet` | `pages/customer/wallet.tsx` | `useGetWallet` | Button, Card, Badge | Wallet balance card, top-up CTA, coupon list with copy code, transaction history table |
| `/profile` | `pages/customer/profile.tsx` | `useGetUserProfile` | Button, Link, Avatar | Profile header (photo/name/email), settings menu items (Personal Details, Saved Salons, Notifications, Privacy, Help) |
| `/settings` | `pages/customer/settings.tsx` | — | Input, Button | Edit personal details, change password, etc. |
| `/notifications` | `pages/customer/notifications.tsx` | — | Card, Badge | Notification list with read/unread states |

### Dashboard Pages (7 pages)

| Route | Component File | Core Functionality |
|-------|---------------|-------------------|
| `/dashboard` | `pages/dashboard/home.tsx` | KPI cards (Today's Bookings, Revenue, Staff Count, Avg Rating), revenue area chart, top services bar chart |
| `/dashboard/bookings` | `pages/dashboard/bookings.tsx` | Tabbed bookings (Today/Upcoming/Past), search+filter, booking cards with Accept/Decline/Start/Complete actions |
| `/dashboard/services` | `pages/dashboard/services.tsx` | Service CRUD table (name, category, duration, price, status), Add Service button, inline search |
| `/dashboard/staff` | `pages/dashboard/staff.tsx` | Staff management (add/remove, shift assignment) — *stub page* |
| `/dashboard/offers` | `pages/dashboard/offers.tsx` | Create/manage promotions and discount codes — *stub page* |
| `/dashboard/reviews` | `pages/dashboard/reviews.tsx` | View and reply to customer reviews — *stub page* |
| `/dashboard/settings` | `pages/dashboard/settings.tsx` | Salon settings: hours, profile, contact info — *stub page* |

### Admin Pages (5 pages)

| Route | Component File | Core Functionality |
|-------|---------------|-------------------|
| `/admin` | `pages/admin/home.tsx` | Platform KPIs (Revenue, Active Salons, Total Users, Bookings), revenue trend area chart, salon status pie chart |
| `/admin/salons` | `pages/admin/salons.tsx` | All salons management: approve/suspend/edit |
| `/admin/users` | `pages/admin/users.tsx` | All users: filter by role, change roles, ban/delete |
| `/admin/bookings` | `pages/admin/bookings.tsx` | Platform-wide bookings overview and filtering |
| `/admin/analytics` | `pages/admin/analytics.tsx` | Platform analytics: revenue trends, user growth, conversion metrics |

---

## 5.3 Layout Architecture Diagram

```
┌──────────────────────────────────────────────────────────────────────┐
│                     LAYOUT COMPOSITION                              │
└──────────────────────────────────────────────────────────────────────┘

 APP SHELL (App.tsx)
 ├─ QueryClientProvider (retry: false, refetchOnWindowFocus: false)
 ├─ TooltipProvider (global tooltip context)
 ├─ WouterRouter (base URL from env)
 │  └─ AppRouter — location brancher
 │     ├── /admin*   → AdminRouter + AdminLayout
 │     ├── /dash*    → DashboardRouter + DashboardLayout  
 │     └── default   → CustomerRouter + CustomerLayout
 └─ Toaster (global toast notifications)

┌──────────────┬──────────────────┬───────────────────────┐
│  Customer    │  Partner/Dash    │    Super Admin        │
│  Layout      │  Layout          │    Layout             │
├──────────────┼──────────────────┼───────────────────────┤
│ Fixed top    │ Mobile: top hdr  │ Mobile: top hdr       │
│ header (all  │ Desktop: sidebar │ Desktop: fixed dark   │
│ screen sizes)│                 │   navy sidebar         │
│              │                  │   + offset top bar     │
│ Top header:  │ Sidebar items:   │ Sidebar items:        │
│ • Logo       │ • Overview       │ • Platform             │
│ • Location   │ • Bookings       │ • Salons               │
│   pill       │ • Services       │ • Users                │
│ • Desktop nav│ • Staff          │ • Bookings             │
│   (6 items)  │ • Offers         │ • Analytics            │
│ • Partner    │ • Reviews        │                        │
│   Portal btn │ • Settings       │ Sub-header:           │
│ • Avatar     │                  │ • Page title           │
│              │ Mobile header:   │ • System status dot    │
│ Bottom nav:  │ • Bell icon      │                        │
│ (5 items)    │ • Sheet sidebar  │                        │
│ [Home        │ trigger          │ Content padding:       │
│  Search      │                  │ • pt-14/16 (hdr)      │
│  Bookings    │ Content area:    │   pb-20 (bot nav)     │
│  Saved       │ • Max-w-6xl      │                        │
│  Wallet      │ • p-4/8          │ Main:                 │
│  Profile]    │                  │ • flex-col md:flex-row │
│              │                  │ • Sidebar sticky h-screen│
│ Responsive:  │                  │ • Main flex-1          │
│ • Mobile:    │                  │                        │
│   bot nav +  │                  │ Content:              │
│   fixed hdr  │ Content:         │ • dark theme           │
│ • Desktop:   │   max-w-7xl      │ • pt-[5.5rem]/pt-8     │
│   top nav    │                  │                        │
└──────────────┴──────────────────┴────────────────────────┘

RESPONSIVE BREAKPOINT: md (768px) — consistent across all layouts
```

---

## 5.4 Mobile vs Desktop Layout Mapping

| Breakpoint | Customer Nav | Partner Nav | Admin Nav | Content Width |
|-----------|-------------|------------|----------|---------------|
| `< 768px` (mobile) | Bottom tab bar (5 items) + fixed top header | Sheet menu (hamburger) + sticky top header | Sheet menu (hamburger) + sticky dark header | Full-width, px-4/6 padding |
| `>= 768px` (desktop) | Fixed top header with inline nav links + desktop "Partner Portal" button | Left sidebar (w-72, sticky h-screen) + top bar | Fixed left sidebar (w-64, dark #111827) + offset top bar | max-w-screen-xl centered, px-8 padding |
