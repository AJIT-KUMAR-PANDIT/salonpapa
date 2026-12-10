# 02 — Flow Charts

## 2.1 Customer Application Flow

```
┌──────────────────────────────────────────────────────────────────────┐
│                        CUSTOMER APPLICATION FLOW                      │
└──────────────────────────────────────────────────────────────────────┘

                          ┌─────────────┐
                          │   App Start │
                          └──────┬──────┘
                                 │
                    ┌────────────▼────────────┐
                    │  WouterRouter (base URL)│
                    └────────────┬────────────┘
                                 │
                    ┌────────────▼─────────────┐
                    │  AppRouter: check /location│
                    └──┬──────────┬───────────┐
                       │          │           │
              /admin…  │   /dash… │     default │
                       │          │           │
         ┌─────────────▼──┐ ┌────▼───────┐ ┌──▼──────────┐
         │ AdminRouter    │ │ Dashboard… │ │CustomerRout…│ │
         │ + AdminLayout  │ │ + Dash…    │ │+ Cust…      │ │
         └──────┬─────────┘ └────┬───────┘ └────┬────────┘
                │                │               │
        ┌───────▼───────┐  ┌────▼─────┐   ┌────▼────────────────┐
        │ /admin home   │  │/dash home│   │ /  (Customer Home)  │
        │ /admin/salons │  │/dash/bkgs│   │  ├─ Search Salons   │
        │ /admin/users  │  │/dash/svc  │   │  ├─ Salon Detail    │
        │ /admin/book…  │  │/dash/stf  │   │  ├─ Booking Flow    │
        │ /admin/anlycs │  │/dash/offr│   │  ├─ Bookings List   │
        └───────────────┘  │/dash/rev  │   │  ├─ Booking Detail  │
                   │       │/dash/sett│   │  ├─ Favorites       │
                   │       └────┬─────┘   │  ├─ Wallet          │
                   │            │         │  └─ Profile         │
                   │            │         └─────────────────────┘
                   │            │
              ┌────▼────┐   ┌───▼────┐
              │Super    │   │Partner  │
              │Admin UI │   │ Dashboard│
              └─────────┘   └─────────┘
```

---

## 2.2 Salon Discovery & Booking Flow (Happy Path)

```
┌──────────────────────────────────────────────────────────────────────┐
│                    SALON DISCOVERY → BOOKING FLOW                     │
└──────────────────────────────────────────────────────────────────────┘

 Customer Home (/)
       │
       ▼
 ┌───────────────────┐
 │  Hero + Search Bar │
 │  + Categories      │
 │  + Nearby Salons   │
 │  + Featured Banner │
 └────────┬──────────┘
          │  (tap / type + click)
          ▼
 ┌──────────────────────┐
 │  Search Results (/search)         ◄────────┐
 │  • Search query input                      │
 │  • Category filter pills                   │
 │  • Salon cards (rating, distance, price)   │
 └────────┬─────────────────┘               │
          │ (tap salon card)                 │
          ▼                                  │
 ┌──────────────────────┐                    │
 │  Salon Detail (/salon/:id)                  │
 │  ┌────────────────────────────────────────┐ │
 │  │ Tabs: Services | About | Gallery | Rev  │ │
 │  ├────────────────────────────────────────┤ │
 │  │ Rating, Address, Hours                 │ │
 │  │ Service list (name, duration, price)   │ │
 │  │ "Book" CTA on each service             │ │
 │  └────────────────────────────────────────┘ │
 └────────┬───────────────┘                    │
          │ (tap "Book")                       │
          ▼                                    │
 ┌───────────────────────┐                     │
 │  Booking Flow (/salon/:id/book)              │
 │                                               │
 │  Step 1: Select Date & Time                  │
 │  ┌─────────────────────────────────────────┐ │
 │  │  [Calendar]            [Time Slots Grid]│ │
 │  │                                          │ │
 │  │  ◄── Pick date ──►    ◄── Pick time ──►│ │
 │  └─────────────────────────────────────────┘ │
 │         ▼ (tap "Continue")                   │
 │  Step 2: Review & Payment                    │
 │  ┌─────────────────────────────────────────┐ │
 │  │  Booking Summary                         │ │
 │  │  ├─ Salon + Date + Time                 │ │
 │  │  ├─ Services + Prices                   │ │
 │  │  ├─ Taxes/Fees                          │ │
 │  │  ├─ Payment method (Visa ****4242)      │ │
 │  │  └─ Total: $XX.XX                       │ │
 │  └─────────────────────────────────────────┘ │
 │         ▼ (tap "Pay & Confirm")              │
 └─────────┬────────────────┘                   │
           │                                    │
           ▼                                    │
 ┌───────────────────────┐                      │
 │  Booking Success      │                      │
 │  (/booking/success)   │                      │
 │  • Confirmation       │                      │
 │  • Next steps info    │                      │
 └───────────────────────┘                      │
                                                │
         ┌──────────────────────────────────────┘
         │ (user wants to browse more)
         ▼
   ┌────────────────────┐
   │  ◄── Back to Search│── (repeat loop)
   └────────────────────┘
```

---

## 2.3 Partner Dashboard Flow (Salon Owner)

```
┌──────────────────────────────────────────────────────────────────────┐
│                     PARTNER DASHBOARD FLOW                            │
└──────────────────────────────────────────────────────────────────────┘

 ┌─────────────────────────────────────────────────┐
 │  /dashboard (Partner Portal Entry)              │
 │  ┌─────────────────────────────────────────────┐│
 │  │ Sidebar: Overview | Bookings | Services…    ││
 │  │ Top bar: Notifications | Profile             ││
 │  └─────────────────────────────────────────────┘│
 └──────────┬──────────────────────────────────────┘
            │
     ┌──────▼──────────┐   ┌──────────┐   ┌──────────┐
     │ Overview        │   │ Bookings │   │ Services │
     │ /dashboard      │   │ /bkgs    │   │ /services│
     │                 │   │          │   │          │
     │ ◄─ KPI Cards:  │   │ ◄─ List: │   │ ◄─ CRUD: │
     │   Today Bkgs   │   │   All bkgs│   │   Add    │
     │   Revenue      │   │   Status: │   │   Edit   │
     │   Staff count  │   │   Conf/Pen│   │   Delete │
     │   Avg Rating   │   │          │   │          │
     │                 │   │ Actions: │   │ Fields:  │
     │ ◄─ Charts:     │   │ Accept/  │   │ name,    │
     │   Revenue Area │   │ Decline/ │   │ price,   │
     │   Services Bar │   │ Complete │   │ duration │
     └─────────────────┘   └──────────┘   └──────────┘

     ┌──────────┐   ┌──────────┐   ┌──────────────┐   ┌──────────────┐
     │ Staff    │   │ Offers   │   │ Reviews      │   │ Settings     │
     │ /staff   │   │ /offers  │   │ /reviews     │   │ /settings    │
     │          │   │          │   │              │   │              │
     │ ◄─ Add/  │   │ ◄─ Create│   │ ◄─ List      │   │ ◄─ Salon info│
     │   Remove │   │   Promo  │   │   Star ratings│   │    ◄─ Hours  │
     │   Shifts │   │   Codes  │   │   Reply      │   │    ◄─ Profile│
     └──────────┘   └──────────┘   └──────────────┘   └──────────────┘
```

---

## 2.4 Super Admin Flow (Platform)

```
┌──────────────────────────────────────────────────────────────────────┐
│                       SUPER ADMIN FLOW                                │
└──────────────────────────────────────────────────────────────────────┘

 ┌─────────────────────────────────────────────────────┐
 │  /admin (Platform Entry — Dark Navy Sidebar)        │
 │  Status: "System Online" (green indicator)          │
 └────────────┬────────────────────────────────────────┘
              │
     ┌────────▼──────────┐   ┌──────────────┐   ┌────────────┐
     │ Platform Overview │   │ Salons       │   │ Users      │
     │ /admin            │   │ /salons      │   │ /users     │
     │                     │   │              │   │            │
     │ ◄─ KPI Cards:     │   │ ◄─ List all  │   │ ◄─ List    │
     │   Platform Rev    │   │   Salons     │   │   Customers│
     │   Active Salons   │   │   Approve/   │   │   Salon    │
     │   Total Users     │   │   Suspend    │   │   Admins   │
     │   Total Bkgs      │   │   Edit       │   │   Roles    │
     │                     │   │              │   │            │
     │ ◄─ Charts:        │   │ Status:      │   │ Actions:   │
     │   Revenue Trend   │   │ Active/Pend/ │   │ Ban,       │
     │   Salon Status    │   │ Suspended    │   │ Edit,      │
     │   Pie Chart       │   │              │   │ Delete     │
     └───────────────────┘   └──────────────┘   └────────────┘

     ┌──────────────┐   ┌──────────────┐
     │ Bookings     │   │ Analytics    │
     │ /bookings    │   │ /analytics   │
     │              │   │              │
     │ ◄─ Platform  │   │ ◄─ Revenue   │
     │   all bkgs   │   │   Trends     │
     │   Filter by: │   │   Salon perf.│
     │   date, salon│   │   User growth│
     │   status     │   │   Conversion │
     └──────────────┘   └──────────────┘
```

---

## 2.5 Booking State Machine

```
┌──────────────────────────────────────────────────────────────────────┐
│                   BOOKING LIFECYCLE STATE MACHINE                     │
└──────────────────────────────────────────────────────────────────────┘

                          ┌─────────────┐
                          │   CREATED   │
                          │ (pending)   │
                          └──────┬──────┘
                                 │
                    ┌────────────▼────────────┐
                    │   Partner reviews       │
                    └────┬────────────┬───────┘
                         │            │
                  Accept │            │ Decline
                         │            │
              ┌──────────▼──────┐ ┌───▼──────────────┐
              │   CONFIRMED     │ │    CANCELLED     │
              │                 │ │    (by partner)  │
              │ ◄─ Service      │ └──────────────────┘
              │    Execution:   │
              │                 │
              │    ┌────────────▼─────────┐
              │    │   IN_PROGRESS        │
              │    └────────┬─────────────┘
              │             │
              │     Service completed
              │             │
              │    ┌────────▼──────────┐
              │    │   COMPLETED       │
              │    │                   │
              │    │ ◄─ Payment        │
              │    │ ◄─ Review         │
              │    │ ◄─ Wallet credit  │
              │    └────────┬──────────┘
              │             │
              │    ┌────────▼──────────┐
              │    │   REVIEWED        │
              │    └───────────────────┘
              │
     ┌────────▼──────────┐
     │ CANCELLED         │
     │ (by customer)     │
     │ ◄─ Free cancel:   │
     │    2h before      │
     └───────────────────┘
```

---

## 2.6 Wallet & Payment Flow

```
┌──────────────────────────────────────────────────────────────────────┐
│                        WALLET & PAYMENT FLOW                          │
└──────────────────────────────────────────────────────────────────────┘

 ┌─────────────┐
 │ Customer    │
 │ Wallet (/wallet)        ┌───────────────┐
 └──────┬────────┘         │               │
        │                  │   Top Up      │
        │                  │   ◄── Credit  │
        │                  │   Card / UPI  │
        ▼                  │               │
 ┌──────────────┐    ┌─────▼───────────────┐
 │ Balance:     │    │  Payment Gateway    │
 │ $124.50      │◄───│  (Stripe/Razorpay)  │
 │              │    └───────────────────────┘
 │ Loyalty: 450 │
 │ PTS          │
 └──────┬───────┘
        │
        ▼
 ┌──────────────────────────────────┐
 │  Booking Payment                  │
 │                                  │
 │  ◄─ Wallet Balance (default)     │
 │  ◄─ Visa ****4242                │
 │                                  │
 │  Debit flow:                     │
 │  Wallet - $45 ─► Salon receives  │
 │              - Platform fee        │
 └──────────────────────────────────┘
```

---

## 2.7 Routing Architecture

```
┌──────────────────────────────────────────────────────────────────────┐
│                        ROUTING TREE                                   │
└──────────────────────────────────────────────────────────────────────┘

 WouterRouter (base: import.meta.env.BASE_URL)
         │
         ▼
    AppRouter (location-based dispatch)
         │
    ┌────┼─────────────────────────┐
    │    │                         │
 /admin… /dash…          default (root)
    │    │                         │
 AdminRt  DashRt              CustRt
 +AdminL +DashL               +CustL
    │    │                         │
 ┌──▼──┐ ┌─▼────────┐      ┌──────▼─────────────┐
 │Routes│ │  Routes   │      │      Routes        │
 └──────┘ └──────────┘      └────────────────────┘

 CUSTOMER ROUTES (13 total):
 /                     → Home
 /search               → Search
 /salon/:id            → SalonDetail
 /salon/:id/book       → BookingFlow
 /booking/success      → BookingSuccess
 /bookings             → Bookings
 /bookings/:id         → BookingDetail
 /favorites            → Favorites
 /wallet               → Wallet
 /profile              → Profile
 /settings             → Settings
 /notifications        → Notifications
 (fallback)            → NotFound

 DASHBOARD ROUTES (8 total):
 /dashboard            → DashboardHome
 /dashboard/bookings   → DashboardBookings
 /dashboard/services   → DashboardServices
 /dashboard/staff      → DashboardStaff
 /dashboard/offers     → DashboardOffers
 /dashboard/reviews    → DashboardReviews
 /dashboard/settings   → DashboardSettings
 (fallback)            → NotFound

 ADMIN ROUTES (6 total):
 /admin                → AdminHome
 /admin/salons         → AdminSalons
 /admin/users          → AdminUsers
 /admin/bookings       → AdminBookings
 /admin/analytics      → AdminAnalytics
 (fallback)            → NotFound
```

---

## 2.8 Component Tree

```
┌──────────────────────────────────────────────────────────────────────┐
│                     REACT COMPONENT TREE                              │
└──────────────────────────────────────────────────────────────────────┘

 App (App.tsx)
 ├─ QueryClientProvider (TanStack)
 ├─ TooltipProvider
 ├─ WouterRouter
 │  └─ AppRouter
 │     ├─ CustomerRouter OR DashboardRouter OR AdminRouter
 │     │  ├─ CustomerLayout / DashboardLayout / AdminLayout
 │     │  │  ├─ [Fixed Header + Sidebar/Nav]
 │     │  │  └─ <main> → <Switch>
 │     │  │     ├─ Route: Home (pages/customer/home)
 │     │  │     ├─ Route: Search (pages/customer/search)
 │     │  │     ├─ Route: SalonDetail (pages/customer/salon)
 │     │  │     ├─ Route: BookingFlow (pages/customer/book) [2-step]
 │     │  │     ├─ Route: BookingSuccess (pages/customer/booking-success)
 │     │  │     ├─ Route: Bookings (pages/customer/bookings)
 │     │  │     ├─ Route: BookingDetail (pages/customer/booking-detail)
 │     │  │     ├─ Route: Favorites (pages/customer/favorites)
 │     │  │     ├─ Route: Wallet (pages/customer/wallet)
 │     │  │     ├─ Route: Profile (pages/customer/profile)
 │     │  │     ├─ Route: Settings (pages/customer/settings)
 │     │  │     ├─ Route: Notifications (pages/customer/notifications)
 │     │  │     ├─ Route: DashboardHome (pages/dashboard/home)
 │     │  │     ├─ Route: DashboardBookings (pages/dashboard/bookings)
 │     │  │     ├─ Route: DashboardServices (pages/dashboard/services)
 │     │  │     ├─ Route: DashboardStaff (pages/dashboard/staff)
 │     │  │     ├─ Route: DashboardOffers (pages/dashboard/offers)
 │     │  │     ├─ Route: DashboardReviews (pages/dashboard/reviews)
 │     │  │     ├─ Route: DashboardSettings (pages/dashboard/settings)
 │     │  │     ├─ Route: AdminHome (pages/admin/home)
 │     │  │     ├─ Route: AdminSalons (pages/admin/salons)
 │     │  │     ├─ Route: AdminUsers (pages/admin/users)
 │     │  │     ├─ Route: AdminBookings (pages/admin/bookings)
 │     │  │     └─ Route: AdminAnalytics (pages/admin/analytics)
 │     │  │     └─ (fallback): NotFound
 │     │  └─ Toaster (sonner)

 UI LIBRARY (src/components/ui/) — 50+ shadcn/radix primitives:
 accordion, alert-dialog, alert, aspect-ratio, avatar, badge,
 breadcrumb, button, carousel, chart, checkbox, collapsible, command,
 context-menu, dialog, drawer, dropdown-menu, empty, field, form,
 hover-card, input, input-group, input-otp, item, kbd, label,
 menubar, navigation-menu, pagination, popover, progress, radio-group,
 resizable, scroll-area, select, separator, sheet, sidebar, skeleton,
 slider, sonner, spinner, switch, table, tabs, textarea, toast,
 toaster, toggle, toggle-group, tooltip

 CUSTOM HOOKS:
 ├─ use-mobile.tsx    (responsive breakpoint)
 └─ use-toast.ts      (toast notification system)
```
