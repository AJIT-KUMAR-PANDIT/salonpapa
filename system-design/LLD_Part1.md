# SALONPAPA — LOW-LEVEL DESIGN (LLD)

---

## Document Information

| Field | Value |
|-------|-------|
| Project | SalonPapa — Salon Booking Marketplace Platform |
| Version | 1.0 |
| Date | 2026-12-10 |
| Status | Draft |
| Scope | Detailed module specs, interface contracts, data structures, algorithms, DB schemas, API specs, test strategy |

---

## Table of Contents

1. [Module Specifications](#1-module-specifications)
   - 1.1 Router & Layout Module
   - 1.2 Customer Pages Module
   - 1.3 Partner Dashboard Module
   - 1.4 Admin Platform Module
   - 1.5 API Client Hooks Module
   - 1.6 UI Component Library Module
2. [Database Schema](#2-database-schema)
3. [API Contract Specifications](#3-api-contract-specifications)
4. [Booking Engine — Algorithm Specification](#4-booking-engine--algorithm-specification)
5. [Security & Authorization Detail](#5-security--authorization-detail)
6. [Error Handling Specification](#6-error-handling-specification)
7. [Testing Strategy](#7-testing-strategy)

---

## 1. Module Specifications

### 1.1 Router & Layout Module (`src/App.tsx`)

#### Responsibility

- Initialize QueryClient with global defaults
- Mount React root
- Route incoming URLs to one of three layout-routers based on path prefix
- Provide shared context (TooltipProvider, Toaster)

#### Structure

```typescript
// App.tsx — Entry component
// Lines: 1–125 in current codebase

interface QueryClientDefaults {
  queries: {
    retry: false;          // No automatic retry on failure
    refetchOnWindowFocus: false;  // Manual refetch only
  };
}

// Global configuration constants
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

// Router logic (lines 105–110)
function AppRouter() {
  const [location] = useLocation();

  // Dispatch rules (order matters — check most specific first)
  if (location.startsWith('/dashboard')) return <DashboardRouter />;
  if (location.startsWith('/admin'))     return <AdminRouter />;
  return <CustomerRouter />;  // Default: customer path
}

// Root mount (lines 112–123)
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <AppRouter />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
```

#### Routing Table

| URL Prefix | Layout Component | Router Component | Nav Style |
|-----------|-----------------|------------------|-----------|
| `/admin/*` | `AdminLayout` | `AdminRouter` (5 routes) | Dark sidebar + top sub-header |
| `/dashboard/*` | `DashboardLayout` | `DashboardRouter` (7 routes) | Light sidebar + top bar |
| Other (`/`) | `CustomerLayout` | `CustomerRouter` (12 routes) | Fixed header + bottom tab nav |

#### CustomerRouter Routes (lines 51–71)

```typescript
<Switch>
  <Route path="/"                    component={Home} />
  <Route path="/search"              component={Search} />
  <Route path="/salon/:id"           component={SalonDetail} />
  <Route path="/salon/:id/book"      component={BookingFlow} />
  <Route path="/booking/success"     component={BookingSuccess} />
  <Route path="/bookings"            component={Bookings} />
  <Route path="/bookings/:id"        component={BookingDetail} />
  <Route path="/favorites"           component={Favorites} />
  <Route path="/wallet"              component={Wallet} />
  <Route path="/profile"             component={Profile} />
  <Route path="/settings"            component={Settings} />
  <Route path="/notifications"       component={Notifications} />
  <Route component={NotFound} />      {/* Fallback */}
</Switch>
```

#### DashboardRouter Routes (lines 73–88)

```typescript
<Switch>
  <Route path="/dashboard"            component={DashboardHome} />
  <Route path="/dashboard/bookings"   component={DashboardBookings} />
  <Route path="/dashboard/services"   component={DashboardServices} />
  <Route path="/dashboard/staff"      component={DashboardStaff} />
  <Route path="/dashboard/offers"     component={DashboardOffers} />
  <Route path="/dashboard/reviews"    component={DashboardReviews} />
  <Route path="/dashboard/settings"   component={DashboardSettings} />
  <Route component={NotFound} />       {/* Fallback */}
</Switch>
```

#### AdminRouter Routes (lines 90–103)

```typescript
<Switch>
  <Route path="/admin"                component={AdminHome} />
  <Route path="/admin/salons"         component={AdminSalons} />
  <Route path="/admin/users"          component={AdminUsers} />
  <Route path="/admin/bookings"       component={AdminBookings} />
  <Route path="/admin/analytics"      component={AdminAnalytics} />
  <Route component={NotFound} />        {/* Fallback */}
</Switch>
```

#### Layout Dispatch Algorithm

```
Function: resolveLayout(location)
Input:  location string (e.g., "/salon/abc123")
Output: Layout + Router component

Steps:
1. If location starts with "/admin"
     → return { layout: AdminLayout, router: AdminRouter }
2. If location starts with "/dashboard"
     → return { layout: DashboardLayout, router: DashboardRouter }
3. Default
   → return { layout: CustomerLayout, router: CustomerRouter }
```

---

### 1.2 Layout Components

#### 1.2.1 CustomerLayout (`src/components/CustomerLayout.tsx`)

**Props Interface:**
```typescript
interface CustomerLayoutProps {
  children: React.ReactNode;
}
```

**Navigation Items:**
```typescript
const navItems = [
  { icon: Home,      label: 'Home',    path: '/' },
  { icon: Search,    label: 'Search',   path: '/search' },
  { icon: CalendarHeart, label: 'Bookings', path: '/bookings' },
  { icon: Heart,     label: 'Saved',    path: '/favorites' },
  { icon: Wallet,    label: 'Wallet',   path: '/wallet' },
  { icon: User,      label: 'Profile',  path: '/profile' },
];
```

**Responsiveness:**
| Breakpoint | Nav Component | Header | Content Padding |
|-----------|--------------|--------|----------------|
| `<768px` | Fixed bottom tab bar (5 items) | Fixed top header (h-14) | pt-14 pb-20 |
| `>=768px` | Inline nav links in header | Fixed top header (h-16) | pt-16 pb-8 |

**Active Route Logic:**
```typescript
function isRouteActive(path: string, location: string): boolean {
  if (path === '/' && location !== '/') return false;
  return location.startsWith(path);
}
```

---

#### 1.2.2 DashboardLayout (`src/components/DashboardLayout.tsx`)

**Props Interface:**
```typescript
interface DashboardLayoutProps {
  children: React.ReactNode;
}
```

**Navigation Items:**
```typescript
const navItems = [
  { icon: LayoutDashboard, label: 'Overview',     path: '/dashboard' },
  { icon: Calendar,        label: 'Bookings',     path: '/dashboard/bookings' },
  { icon: Scissors,        label: 'Services',     path: '/dashboard/services' },
  { icon: Users,           label: 'Staff',        path: '/dashboard/staff' },
  { icon: Tags,            label: 'Offers',       path: '/dashboard/offers' },
  { icon: Star,            label: 'Reviews',      path: '/dashboard/reviews' },
  { icon: Settings,        label: 'Settings',     path: '/dashboard/settings' },
];
```

**Layout Structure:**
```
┌──────────┬─────────────────────────────────────┐
│ Sidebar  │   Top Header                        │
│ (w-72    │   [Bell Icon + Profile Avatar]      │
│  h-screen)├─────────────────────────────────────┤
│          │   Page Content                       │
│  Menu:   │   max-w-6xl centered                │
│  Overview│                                      │
│  Bookings│   Padding: p-4 (mobile)             │
│  Services│        p-8 (desktop)                │
│  Staff   │                                     │
│  Offers  │                                     │
│  Reviews │                                     │
│  Settings│                                     │
│  Logout  │                                     │
└──────────┴─────────────────────────────────────┘
```

**Responsiveness:**
| Breakpoint | Sidebar | Header | Nav Trigger |
|-----------|---------|--------|-------------|
| `<768px` | Hidden, Sheet overlay | Sticky top header | Hamburger → Sheet |
| `>=768px` | Fixed left (w-72) | Top bar (h-16) | Always visible |

---

#### 1.2.3 AdminLayout (`src/components/AdminLayout.tsx`)

**Props Interface:**
```typescript
interface AdminLayoutProps {
  children: React.ReactNode;
}
```

**Navigation Items:**
```typescript
const navItems = [
  { icon: Activity,       label: 'Platform', path: '/admin' },
  { icon: Store,          label: 'Salons',   path: '/admin/salons' },
  { icon: Users,          label: 'Users',    path: '/admin/users' },
  { icon: CalendarCheck,  label: 'Bookings', path: '/admin/bookings' },
  { icon: BarChart3,      label: 'Analytics',path: '/admin/analytics' },
];
```

**Visual Design:**
| Element | Style |
|---------|-------|
| Sidebar bg | `#111827` (dark navy) |
| Sidebar text | White / gray-300 |
| Active item | bg-primary (purple gradient) + white text |
| Inactive hover | bg-gray-800 + white text |
| Top bar bg | White, offset by sidebar width (ml-64) |
| Status indicator | Green pulsing dot + "System Online" |
| Page bg | `#F3F4F6` (light gray) |

**Responsiveness:**
| Breakpoint | Sidebar | Header | Nav Trigger |
|-----------|---------|--------|-------------|
| `<768px` | Hidden, Sheet overlay | Sticky dark header | Hamburger → Sheet |
| `>=768px` | Fixed left (w-64) + offset content | Fixed right side (width: calc(100%-16rem)) | Always visible |

---

### 1.3 Customer Pages Module

#### 1.3.1 Home Page (`src/pages/customer/home.tsx`)

**Props:** None (stateless page component)

**Data Dependencies:**
```typescript
// Hooks used (all currently stubbed):
const { data: categories, isLoading }    = useListCategories();
const { data: featuredSalons }            = useListFeaturedSalons();
const { data: nearbySalons }              = useListNearbySalons({ lat: 0, lng: 0, radius: 10 });
```

**Layout Sections (top to bottom):**

| Section | Breakpoint | Layout | Data Source |
|---------|-----------|--------|-------------|
| Hero area with gradient bg | All | px-4 sm:px-6 lg:px-8, pt-24 md:pt-10 pb-8 md:pb-12 | Static text + search bar |
| Location pill | Mobile only | Top hero left | "San Francisco, CA" (hardcoded) |
| Search input + Button | All | Relative container with shadow | User input → navigate("/search") |
| Categories | Mobile | Horizontal scroll (-mx-6 px-6 pb-2) | useListCategories or fallback grid(6 items) |
| Categories | Desktop | Grid cols-6 lg:grid-cols-8 | Same data |
| Featured Banner | All | Gradient bg (from-primary via-[#9B63FF] to-[#B784FF]) | Static CTA text |
| Nearby Salons | Mobile | Horizontal scroll, cards w-[260px] | useListNearbySalons or fallback |
| Nearby Salons | Desktop | Grid cols-2 lg:grid-cols-4 | Same data |

**Fallback Data (when hooks return empty):**
```typescript
const fallbackCategories = [
  { id: '1', name: 'Hair' },
  { id: '2', name: 'Nails' },
  { id: '3', name: 'Skin' },
  { id: '4', name: 'Makeup' },
  { id: '5', name: 'Spa' },
  { id: '6', name: 'Beard' },
];

const fallbackNearbySalons = [
  { id: 'mock-1', name: 'Luxe Beauty Studio', address: '123 Market St', distance: 1.2, rating: 4.8, categories: ['Hair', 'Makeup'] },
  { id: 'mock-2', name: 'Urban Glow Spa', address: '456 Mission St', distance: 2.1, rating: 4.9, categories: ['Skin', 'Spa'] },
  { id: 'mock-3', name: 'Elegance Salon', address: '789 Geary Blvd', distance: 3.4, rating: 4.7, categories: ['Nails', 'Hair'] },
];
```

---

#### 1.3.2 Search Page (`src/pages/customer/search.tsx`)

**State:**
```typescript
const [query, setQuery] = useState('');           // Search text input
const [activeFilter, setActiveFilter] = useState('All');  // Category filter pill
```

**Data Dependency:**
```typescript
const { data, isLoading } = useListSalons({ q: query });
```

**Filter Options:**
```typescript
const filters = ['All', 'Hair', 'Nails', 'Spa', 'Makeup', 'Skin', 'Massage', 'Barber'];
```

**UI Structure:**
```
┌─────────────────────────────────────┐
│ [←] [Search input.........] [⚙️]  │  Search header
├─────────────────────────────────────┤
│ [All][Hair][Nails][Spa]...         │  Filter pills
├─────────────────────────────────────┤
│ Searching... / Salons & Services    │
│ Showing top matches                 │
├─────────────────────────────────────┤
│ ┌───┐ Salon Name      ★★★★ 4.8    │
│ │🖼│ Address • 1.2km        $45    │  Card grid
│ └───┘ Categories: [Hair][Makeup]    │
│                                      │
└─────────────────────────────────────┘
```

**Grid Layout:**
| Breakpoint | Columns | Card Style |
|-----------|---------|------------|
| `<768px` | 1 column | Vertical list, image left of text |
| `>=768px` | Grid cols-2 lg:cols-3 | Horizontal flex cards |

---

#### 1.3.3 Salon Detail Page (`src/pages/customer/salon.tsx`)

**Props via Route:**
```typescript
const [, params] = useRoute('/salon/:id');
const salonId: string = params?.id || '';
```

**State:**
```typescript
const [isFavorite, setIsFavorite] = useState(false);
```

**Data Dependencies:**
```typescript
const { data: salon, isLoading } = useGetSalon(salonId);
const { data: services } = useListSalonServices(salonId);
```

**Tabs (4 panels):**
| Tab Value | Label | Content |
|-----------|-------|---------|
| `services` | Services | Service list with prices, durations, Book buttons |
| `about` | About | Description + opening hours table |
| `gallery` | Gallery | 6-image grid (aspect-square) |
| `reviews` | Reviews | Review cards with avatars, ratings, text |

**Salon Info Bar:**
```
[★★★★★ 4.8 (124 reviews)] • [📍 123 Street, City]
```

**Sidebar Card (Desktop only, lg+):**
```
┌─────────────────────────┐
│ Book an Appointment     │
│ Instant confirmation    │
│                         │
│ ★★★★ Excellent          │
│ Free cancel 2h before   │
│                         │
│ [Book Appointment Now]  │
└─────────────────────────┘
```

---

#### 1.3.4 Booking Flow (`src/pages/customer/book.tsx`)

**Props via Route:**
```typescript
const [, params] = useRoute('/salon/:id/book');
const salonId: string = params?.id || '';
```

**State Machine (2 steps):**
```typescript
const [step, setStep] = useState(1);  // Step 1 → Step 2
const [date, setDate] = useState<Date | undefined>(new Date());
const [time, setTime] = useState<string | null>('10:00 AM');
```

**Progress Bar:**
```html
<div className="progress-bar">
  <div style={{ width: step === 1 ? '50%' : '100%' }} />
</div>
```

**Step 1 — Date & Time Selection:**
```
┌───────────────────────┬───────────────────────┐
│  [Calendar Component] │  Available Slots      │
│                       │                       │
│  Dec 2026             │  09:00   09:30        │
│  Mo Tu We Th Fr       │  10:00   10:30        │
│  [24][25][26]         │  11:00   11:30        │
│                       │  01:00   01:30        │
│                       │  02:00   03:00        │
│                       │  04:00   05:00        │
└───────────────────────┴───────────────────────┘
```

Time slots grid: `grid-cols-3 sm:grid-cols-4`

**Step 2 — Review & Confirm:**
```
┌───────────────────────────────────────┐
│ Booking Summary                       │
│                                       │
│ [🖼] Luxe Beauty Studio               │
│      📅 Oct 24 at 10:00 AM           │
│                                       │
│ Premium Haircut & Styling   $45.00    │
│ Beard Trim & Facial          $20.00    │
│ Taxes & Platform Fees        $4.50    │
│ ─────────────────────────────────     │
│ Total Amount                 $69.50   │
│                                       │
│ Payment Method                        │
│ [💳 Visa ****4242] ✓ (selected)      │
│ [➕ Add new payment card]             │
└───────────────────────────────────────┘
```

**Navigation Logic:**
```typescript
// Step 1 → Step 2
onClick={() => step === 1 ? setStep(2) : handleBook()}

// Booking success redirect
const handleBook = () => { navigate('/booking/success'); };
```

---

#### 1.3.5 Bookings List (`src/pages/customer/bookings.tsx`)

**Tabs:** Upcoming | Completed | Cancelled

**Data Dependencies:**
```typescript
const { data: upcoming, isLoading } = useListMyBookings({ status: 'upcoming' });
const { data: completed } = useListMyBookings({ status: 'completed' });
```

**Booking Card Structure:**
```
┌─────────────────────────────┐
│ [🖼] Luxe Beauty Studio    │
│      Booking ID: #1         │
│                             │
│ ┌───┬───┐                  │
│ │📅  │⏰  │                 │
│ │Oct│ │10│                 │
│ │24│ │AM│                 │
│ └───┴───┘                  │
│                             │
│ 1 Service(s)     $45.00    │
│      [Confirmed ✓]          │
└─────────────────────────────┘
```

**Grid Layout:** `grid-cols-1 md:cols-2 lg:cols-3`

---

#### 1.3.6 Booking Detail (`src/pages/customer/booking-detail.tsx`)

**Route Param:**
```typescript
const [, params] = useRoute('/bookings/:id');
const bookingId: string = params?.id || '';
```

**Data Dependencies:**
```typescript
// const { data: booking } = useGetBooking(bookingId);  // Commented out — uses mock
```

**Card Sections (vertical stack):**
1. Status Card — large icon + "Appointment Confirmed" text + date/time pills
2. Salon Card — image, name, address, navigation + call action buttons
3. Services Card — list with duration, staff name, individual prices, total
4. Action Buttons — Cancel (destructive) + Reschedule (primary)

**Status Color Mapping:**
```typescript
const statusColor = {
  confirmed: 'bg-emerald-100 text-emerald-700',
  pending: 'bg-amber-100 text-amber-700',
  cancelled: 'bg-destructive/10 text-destructive',
};
```

---

#### 1.3.7 Favorites (`src/pages/customer/favorites.tsx`)

**State:**
```typescript
const [activeFilter, setActiveFilter] = useState('All');
const { data: favorites = [], isLoading } = useListFavorites();
```

**Filter Pills:** All | Nearby | Recently Viewed

**Card Layout:** Grid of salon cards with image, rating badge (absolute top-right), name, address/distance, category chips, heart (remove) button.

---

#### 1.3.8 Wallet (`src/pages/customer/wallet.tsx`)

**Mock Data Structure:**
```typescript
const wallet = {
  balance: 124.50,
  loyaltyPoints: 450,
  transactions: [
    { id: '1', description: 'Added to wallet', amount: 50, type: 'credit', date: 'Oct 20, 2023' },
    { id: '2', description: 'Luxe Beauty Studio', amount: 45, type: 'debit', date: 'Oct 15, 2023' },
    { id: '3', description: 'Cashback received', amount: 4.5, type: 'credit', date: 'Oct 15, 2023' },
  ],
  coupons: [
    { id: '1', code: 'WELCOME20', discountValue: 20, discountType: 'percentage', title: '20% off first booking' },
    { id: '2', code: 'GLOWSPA15', discountValue: 15, discountType: 'percentage', title: '15% off Spa Services' },
  ],
};
```

**Wallet Card Visual:**
```
┌─────────────────────────────┐
│ Available Balance           │  SP logo
│ $124.50                     │
│                             │
│ Loyalty Points       ✨ 450 │
│              [Top Up Wallet]│
└─────────────────────────────┘
```

---

#### 1.3.9 Profile (`src/pages/customer/profile.tsx`)

**Mock Data:**
```typescript
const profile = {
  name: 'Emily Chen',
  email: 'emily.chen@example.com',
  phone: '+1 (555) 123-4567',
  photo: 'https://api.dicebear.com/7.x/notionists/svg?seed=Felix...',
  totalBookings: 12,
};
```

**Menu Items:**
| Icon | Label | Link |
|------|-------|------|
| User | Personal Details | `/settings/personal` |
| Heart | Saved Salons | `/favorites` |
| Bell | Notifications | `/notifications` |
| Shield | Privacy & Security | `/settings/privacy` |
| Help | Help & Support | `/support` |

---

### 1.4 Partner Dashboard Module

#### 1.4.1 Dashboard Home (`src/pages/dashboard/home.tsx`) — **RENDERED**

**KPI Cards:**
| Metric | Value | Icon | Trend |
|--------|-------|------|-------|
| Today's Bookings | 12 | CalendarCheck | +2 from yesterday (emerald) |
| This Week Revenue | $4,850 | DollarSign | +14% from last week (emerald) |
| Active Staff | 6/8 | Users | "Currently working" |
| Average Rating | 4.8 | TrendingUp | Based on 124 reviews |

**Charts:**
1. **Revenue This Week** — Area chart with gradient fill (`linearGradient` from primary/30 to primary/0), data: `[{day, value}]` for Mon–Sun
2. **Top Services** — Horizontal bar chart, data: `[{name, bookings}]` — Haircut(145), Coloring(86), Balayage(64), Blowout(52)

---

#### 1.4.2 Dashboard Bookings (`src/pages/dashboard/bookings.tsx`) — **RENDERED**

**Tabs:** Today | Upcoming | Past

**Booking Card Structure:**
```
┌─────────────────────────────┐
│ Emily Chen          [Confirmed] │
│ #1024                         │
│                              │
│ Premium Haircut      $45     │
│ 🕐 Today, 10:00 AM           │
│                              │
│ [Accept] [Decline]           │  (if pending)
│ [Start Service]              │  (if confirmed)
│ [Complete]                   │  (if in_progress)
└─────────────────────────────┘
```

**Status Badge Mapping:**
| Status | Badge Color | Action Buttons |
|--------|------------|----------------|
| confirmed | bg-emerald-100 | Start Service |
| pending | bg-amber-100 | Accept + Decline |
| in_progress | bg-blue-100 | Complete |

**Grid Layout:** `grid-cols-1 md:cols-2 xl:cols-3`

---

#### 1.4.3 Dashboard Services (`src/pages/dashboard/services.tsx`) — **RENDERED**

**CRUD Table Structure:**
| Column | Sortable | Editable |
|--------|----------|----------|
| Service Name | Yes | Yes (inline) |
| Category | No | Yes (dropdown: Hair, Nails, Spa, Beard) |
| Duration | Yes | Yes (mins) |
| Price | Yes | Yes ($) |
| Status | No | Toggle (active/inactive) |
| Actions | — | Dropdown menu (Edit / Delete) |

**Mock Data:**
```typescript
const services = [
  { id: 1, name: 'Premium Haircut', category: 'Hair', price: 45, duration: 45, status: 'active' },
  { id: 2, name: 'Balayage Color', category: 'Hair', price: 180, duration: 180, status: 'active' },
  { id: 3, name: 'Beard Trim & Lineup', category: 'Beard', price: 25, duration: 30, status: 'active' },
  { id: 4, name: 'Deep Tissue Massage', category: 'Spa', price: 90, duration: 60, status: 'inactive' },
];
```

---

#### 1.4.4 Dashboard Staff (`src/pages/dashboard/staff.tsx`) — **STUB**

**Required Features (to implement):**
- Staff list with CRUD operations
- Shift assignment UI
- Status toggle (active/leave/inactive)
- Average rating per staff member
- Assignment to specific services

---

#### 1.4.5 Dashboard Offers (`src/pages/dashboard/offers.tsx`) — **STUB**

**Required Features (to implement):**
- Create discount code / promotion
- Set start/end dates
- Configure discount type (percentage vs fixed)
- Usage limit tracking
- Active/inactive toggle

---

#### 1.4.6 Dashboard Reviews (`src/pages/dashboard/reviews.tsx`) — **STUB**

**Required Features (to implement):**
- List all reviews for salon
- Show star rating breakdown
- Reply to individual reviews
- Filter by date / rating

---

#### 1.4.7 Dashboard Settings (`src/pages/dashboard/settings.tsx`) — **STUB**

**Required Features (to implement):**
- Update salon name, address, phone, website
- Set operating hours (Mon–Sun)
- Upload cover image
- Change partner password

---

### 1.5 Admin Platform Module

#### 1.5.1 Admin Home (`src/pages/admin/home.tsx`) — **RENDERED**

**KPI Cards:**
| Metric | Value | Trend |
|--------|-------|-------|
| Total Revenue | $349,000 | +12.5% from last month (emerald) |
| Active Salons | 184 | +16 new this month (emerald) |
| Total Users | 12,450 | +840 new this month (emerald) |
| Total Bookings | 45,231 | +5.2% from last month (emerald) |

**Charts:**
1. **Platform Revenue Trend** — Area chart with gradient fill, data: `[{month, revenue, salons}]` for Jan–Jun
2. **Salon Status** — Pie chart, data: `Active(184)/Pending(24)/Suspended(8)`

---

#### 1.5.2 Admin Salons (`src/pages/admin/salons.tsx`) — **STUB**

**Required Features:**
- List all registered salons
- Filter by status (All/Active/Pending/Suspended)
- Approve salon
- Suspend salon
- Edit salon details

---

#### 1.5.3 Admin Users (`src/pages/admin/users.tsx`) — **STUB**

**Required Features:**
- List all users with role filter
- Change user role (Customer ↔ Partner)
- Ban/unban user
- Delete user account

---

#### 1.5.4 Admin Bookings (`src/pages/admin/bookings.tsx`) — **STUB**

**Required Features:**
- Platform-wide booking list
- Filter by salon, date range, status
- View booking details (read-only)
- Override booking status (admin intervention)

---

#### 1.5.5 Admin Analytics (`src/pages/admin/analytics.tsx`) — **STUB**

**Required Features:**
- Revenue trend charts (daily/weekly/monthly toggle)
- User growth chart
- Booking conversion funnel
- Top-performing salons
- Service popularity breakdown

---

### 1.6 API Client Hooks Module (`src/lib/api-client.ts`)

#### Current Stub Implementations

All 14 hooks return placeholder data structures. Here is the interface contract each hook must fulfill when implemented:

```typescript
// Generic return type pattern for all query hooks:
interface QueryHookReturn<TData = unknown> {
  data: TData | null;
  isLoading: boolean;
  error?: Error | null;
}

// Generic return type pattern for mutation hooks:
interface MutationHookReturn<TVariables = unknown, TResult = unknown> {
  mutateAsync: (variables: TVariables) => Promise<TResult>;
  isPending: boolean;
  error?: Error | null;
}
```

#### Hook Interface Specifications

| # | Hook Name | Input Params | Return Data Type | Source Page(s) | Used By |
|---|-----------|-------------|-----------------|---------------|---------|
| 1 | `useListFavorites()` | None | `{ id: string; name: string; rating: number; address: string; coverImage?: string; categories: string[] }[]` | Favorites, Home (heart icon) | B2C |
| 2 | `useGetUserProfile()` | None | `{ name: string; email: string; phone: string; photo: string; totalBookings: number; walletBalance?: number }` | Profile, Header avatar | B2C |
| 3 | `useGetSalon(id)` | `id: string` | `{ name: string; address: string; rating: number; reviewCount: number; description: string; coverImage: string; hours: { mon_fri: string; sat: string; sun: string }; website_url?: string; phone?: string }` | SalonDetail | B2C |
| 4 | `useListSalonServices(salonId)` | `salonId: string` | `{ id: string; name: string; category: string; price: number; durationMinutes: number; status: 'active' \| 'inactive' }[]` | SalonDetail, DashboardServices | B2C/B2B |
| 5 | `useListMyBookings(filters?)` | `{ status?: 'upcoming' \| 'completed' \| 'cancelled' }` | `{ id: string; salonName: string; salonImage: string; date: string; timeSlot: string; services: { name: string; price: number }[]; totalAmount: number; status: string }[]` | Bookings, BookingDetail | B2C |
| 6 | `useGetSalonTimeSlots(params)` | `{ salonId: string; date: string }` | `{ timeSlot: string; available: boolean }[]` | BookingFlow (Step 1) | B2C |
| 7 | `useCreateBooking()` | `{ salonId, serviceIds, date, timeSlot, paymentMethod }` | `{ bookingId: string; status: 'pending' \| 'confirmed' }` | BookingFlow (Submit) | B2C |
| 8 | `useGetBooking(id)` | `id: string` | `{ id: string; salonName: string; date: string; timeSlot: string; services: { name: string; price: number; durationMinutes: number }[]; totalAmount: number; status: string; staffName: string; paymentMethod: string }` | BookingDetail | B2C |
| 9 | `useListSalons(query?)` | `{ q?: string; category?: string }` | `{ id: string; name: string; address: string; rating: number; minPrice: number; categories: string[]; coverImage?: string }[]` | Search, Home (nearby) | B2C |
| 10 | `useGetWallet()` | None | `{ balance: number; loyaltyPoints: number; transactions: { id: string; description: string; amount: number; type: 'credit' \| 'debit'; date: string }[]; coupons: { id: string; code: string; discountValue: number; title: string }[] }` | Wallet | B2C |
| 11 | `useListCategories()` | None | `{ id: string; name: string }[]` | Home (categories) | B2C |
| 12 | `useListNearbySalons(params)` | `{ lat: number; lng: number; radius: number }` | Salon card objects (same as useListSalons + distance field) | Home | B2C |
| 13 | `useListTrendingSalons()` | None | Salon card objects | Home (proposed section, not yet rendered) | B2C |
| 14 | `useListFeaturedSalons()` | None | Salon card objects | Home (featured banner — static CTA) | B2C |

---

### 1.7 UI Component Library Summary (`src/components/ui/`)

**50+ components organized by category:**

| Category | Count | Components |
|----------|-------|-----------|
| Form Controls | 8 | input, textarea, select, checkbox, radio-group, switch, slider, calendar |
| Data Display | 6 | table, badge, card, carousel, skeleton, progress |
| Overlays/Popups | 7 | dialog, sheet, drawer, popover, dropdown-menu, hover-card, tooltip |
| Feedback | 4 | toast, sonner, spinner, alert |
| Navigation | 5 | tabs, breadcrumb, pagination, menubar, navigation-menu |
| Layout | 5 | separator, resizable, scroll-area, sidebar, aspect-ratio |
| Misc | 10+ | accordion, alert-dialog, avatar, collapsible, command, context-menu, field, form, input-group, input-otp, item, kbd, label, sheet |

All components follow shadcn/ui conventions: unstyled primitives via Radix UI, Tailwind CSS utilities for styling, TypeScript props interfaces exported per component.

---

## 2. Database Schema

### 2.1 Collections (Appwrite DocumentDB)

#### Collection: `users`

| Attribute | Type | Size/Constraint | Required | Index |
|-----------|------|-----------------|----------|-------|
| $id | string | UUID format | Auto-generated | PK |
| name | string | 256 chars | Yes | — |
| email | string | 255 chars | Yes | Unique index |
| phone | string | 20 chars | No | Index |
| password_hash | string | 128 chars | Yes | — |
| photo_url | string | URL | No | — |
| role | enum | `customer`, `partner`, `admin` | Yes | Index |
| wallet_balance | decimal | 10,2 (max $999,999.99) | Default: 0.00 | — |
| loyalty_points | integer | 10,8 | Default: 0 | — |
| status | enum | `active`, `suspended` | Default: active | Index |
| created_at | datetime | ISO 8601 | Auto | Index |
| updated_at | datetime | ISO 8601 | Auto | — |

**Security Rules:**
- `read`: `role === 'admin' OR user_id === $id`
- `write`: `role === 'admin' OR user_id === $id`

---

#### Collection: `salons`

| Attribute | Type | Size/Constraint | Required | Index |
|-----------|------|-----------------|----------|-------|
| $id | string | UUID format | Auto-generated | PK |
| owner_id | string | FK → users.$id | Yes | Index |
| name | string | 256 chars | Yes | — |
| address | string | 512 chars | Yes | — |
| cover_image_url | string | URL | No | — |
| rating_avg | float | 0–5, 1 decimal | Default: 0.0 | Index |
| review_count | integer | >= 0 | Default: 0 | — |
| categories | array | Max 5 strings | Yes | Multi-index |
| description | string | 4096 chars | No | Full-text index |
| hours_mon_fri | string | "HH:mm - HH:mm" | Yes | — |
| hours_sat | string | "HH:mm - HH:mm" | Yes | — |
| hours_sun | string | "HH:mm - HH:mm" | Yes | — |
| website_url | string | URL | No | — |
| phone | string | 20 chars | No | — |
| status | enum | `pending`, `active`, `suspended` | Default: pending | Index |
| created_at | datetime | ISO 8601 | Auto | Index |
| updated_at | datetime | ISO 8601 | Auto | — |

**Security Rules:**
- `read`: public (all authenticated users)
- `write`: `role === 'admin' OR user_id === owner_id`

---

#### Collection: `services`

| Attribute | Type | Size/Constraint | Required | Index |
|-----------|------|-----------------|----------|-------|
| $id | string | UUID format | Auto-generated | PK |
| salon_id | string | FK → salons.$id | Yes | Multi-index |
| name | string | 256 chars | Yes | — |
| category | enum | `Hair`, `Nails`, `Skin`, `Makeup`, `Spa`, `Beard`, `Massage`, `Waxing` | Yes | Index |
| price | decimal | 10,2 (max $99,999.99) | Yes | — |
| duration_minutes | integer | 1–720 (mins) | Yes | — |
| description | string | 2048 chars | No | Full-text index |
| status | enum | `active`, `inactive` | Default: active | Index |
| created_at | datetime | ISO 8601 | Auto | Index |
| updated_at | datetime | ISO 8601 | Auto | — |

**Security Rules:**
- `read`: public
- `write`: `role === 'admin' OR user_id === owner_id (via salon)`

---

#### Collection: `staff`

| Attribute | Type | Size/Constraint | Required | Index |
|-----------|------|-----------------|----------|-------|
| $id | string | UUID format | Auto-generated | PK |
| salon_id | string | FK → salons.$id | Yes | Multi-index |
| user_id | string | FK → users.$id (nullable) | No | Index |
| name | string | 256 chars | Yes | — |
| role | enum | `stylist`, `manager`, `assistant` | Default: stylist | Index |
| status | enum | `available`, `busy`, `leave`, `inactive` | Default: available | Index |
| avatar_url | string | URL | No | — |
| created_at | datetime | ISO 8601 | Auto | Index |

**Security Rules:**
- `read`: public
- `write`: `role === 'admin' OR user_id == salon.owner_id`

---

#### Collection: `bookings`

| Attribute | Type | Size/Constraint | Required | Index |
|-----------|------|-----------------|----------|-------|
| $id | string | UUID format | Auto-generated | PK |
| user_id | string | FK → users.$id | Yes | Index |
| salon_id | string | FK → salons.$id | Yes | Multi-index |
| status | enum | `pending`, `confirmed`, `in_progress`, `completed`, `cancelled` | Default: pending | Index |
| selected_date | date | YYYY-MM-DD | Yes | Index |
| selected_time_slot | string | "HH:mm AM/PM" | Yes | — |
| services | json | Array of `{service_id, name, price, duration}` | Yes | — |
| staff_name | string | 256 chars | No | — |
| subtotal | decimal | 10,2 | Yes | — |
| platform_fee | decimal | 10,2 | Default: 0.00 | — |
| total_amount | decimal | 10,2 | Yes | — |
| payment_method | string | "Visa ****4242" etc. | Yes | — |
| payment_status | enum | `pending`, `paid`, `refunded` | Default: pending | Index |
| coupon_code | string | 64 chars (nullable) | No | Index |
| created_at | datetime | ISO 8601 | Auto | Index |
| updated_at | datetime | ISO 8601 | Auto | — |
| cancelled_at | datetime | ISO 8601 (nullable) | No | — |
| cancellation_reason | string | 512 chars (nullable) | No | — |

**Security Rules:**
- `read`: `role === 'admin' OR user_id === $id OR salon.owner_id (via salon lookup)`
- `write`: `user_id === $id OR role === 'admin'`

---

#### Collection: `reviews`

| Attribute | Type | Size/Constraint | Required | Index |
|-----------|------|-----------------|----------|-------|
| $id | string | UUID format | Auto-generated | PK |
| user_id | string | FK → users.$id | Yes | Index |
| salon_id | string | FK → salons.$id | Yes | Multi-index |
| booking_id | string | FK → bookings.$id (nullable) | No | Index |
| rating | integer | 1–5 | Yes | Index |
| comment | string | 2048 chars (nullable) | No | Full-text index |
| status | enum | `visible`, `hidden` | Default: visible | Index |
| created_at | datetime | ISO 8601 | Auto | Index |

**Security Rules:**
- `read`: public
- `write`: `user_id === $id OR role === 'admin'`

---

#### Collection: `favorites`

| Attribute | Type | Size/Constraint | Required | Index |
|-----------|------|-----------------|----------|-------|
| $id | string | UUID format | Auto-generated | PK |
| user_id | string | FK → users.$id | Yes | Multi-index |
| salon_id | string | FK → salons.$id | Yes | Multi-index |
| created_at | datetime | ISO 8601 | Auto | Index |

**Unique Constraint:** `[user_id, salon_id]` — prevents duplicate favorites

**Security Rules:**
- `read`: `role === 'admin' OR user_id === $id`
- `write`: `user_id === $id OR role === 'admin'`

---

#### Collection: `wallets`

| Attribute | Type | Size/Constraint | Required | Index |
|-----------|------|-----------------|----------|-------|
| $id | string | UUID format | Auto-generated | PK |
| user_id | string | FK → users.$id (unique) | Yes | Unique index |
| balance | decimal | 10,2 (max $999,999.99) | Default: 0.00 | — |
| loyalty_points | integer | 10,8 | Default: 0 | Index |
| updated_at | datetime | ISO 8601 | Auto | — |

**Security Rules:**
- `read`: `role === 'admin' OR user_id === $id`
- `write`: `role === 'admin'` (only cloud functions can modify)

---

#### Collection: `wallet_transactions`

| Attribute | Type | Size/Constraint | Required | Index |
|-----------|------|-----------------|----------|-------|
| $id | string | UUID format | Auto-generated | PK |
| wallet_id | string | FK → wallets.$id | Yes | Multi-index |
| user_id | string | FK → users.$id | Yes | Index |
| description | string | 256 chars | Yes | — |
| amount | decimal | signed, 10,2 | Yes | — |
| type | enum | `topup`, `booking_debit`, `cashback`, `refund` | Yes | Index |
| reference_id | string | FK → bookings.$id or payment gateway ref | No | Index |
| created_at | datetime | ISO 8601 | Auto | Index |

**Security Rules:**
- `read`: `role === 'admin' OR user_id === $id`
- `write`: `role === 'admin'` (cloud functions only)

---

#### Collection: `coupons`

| Attribute | Type | Size/Constraint | Required | Index |
|-----------|------|-----------------|----------|-------|
| $id | string | UUID format | Auto-generated | PK |
| code | string | 64 chars, uppercase | Yes | Unique index |
| title | string | 256 chars | Yes | — |
| discount_type | enum | `percentage`, `fixed` | Yes | Index |
| discount_value | decimal | 10,2 | Yes | — |
| min_order_amount | decimal | Default: 0.00 | No | — |
| max_uses | integer (nullable) | Max uses count | No | — |
| current_uses | integer | Default: 0 | Auto | — |
| expires_at | datetime (nullable) | Expiry date | No | Index |
| active | boolean | Default: true | Yes | Index |
| target_role | enum | `customer`, `partner`, `all` | Default: customer | Index |
| created_at | datetime | ISO 8601 | Auto | — |

**Security Rules:**
- `read`: public
- `write`: `role === 'admin'`

---

#### Collection: `offers` (Partner-created promotions)

| Attribute | Type | Size/Constraint | Required | Index |
|-----------|------|-----------------|----------|-------|
| $id | string | UUID format | Auto-generated | PK |
| salon_id | string | FK → salons.$id | Yes | Multi-index |
| title | string | 256 chars | Yes | — |
| description | string | 2048 chars | No | Full-text index |
| coupon_code | string (nullable) | 64 chars | No | Index |
| discount_type | enum | `percentage`, `fixed` | Yes | Index |
| discount_value | decimal | 10,2 | Yes | — |
| starts_at | datetime | Yes | Start date | Index |
| ends_at | datetime (nullable) | Yes | No | Index |
| active | boolean | Default: true | Yes | Index |
| created_by | string | FK → users.$id (partner) | Yes | Index |
| created_at | datetime | ISO 8601 | Auto | — |

**Security Rules:**
- `read`: public (if salon is active)
- `write`: `role === 'admin' OR user_id === created_by`

---

#### Collection: `notifications`

| Attribute | Type | Size/Constraint | Required | Index |
|-----------|------|-----------------|----------|-------|
| $id | string | UUID format | Auto-generated | PK |
| user_id | string | FK → users.$id | Yes | Multi-index |
| title | string | 256 chars | Yes | — |
| body | string | 1024 chars | Yes | — |
| type | enum | `booking_confirmed`, `booking_reminder`, `payment_received`, `review_received`, `promotional` | Yes | Index |
| is_read | boolean | Default: false | Yes | Index |
| data | json (nullable) | Deep link payload {salon_id, booking_id} | No | — |
| created_at | datetime | ISO 8601 | Auto | Index |

**Security Rules:**
- `read`: `role === 'admin' OR user_id === $id`
- `write`: `role === 'admin'` (cloud functions only)

---

### 2.2 Index Summary

| Collection | Primary Key | Secondary Indices | Unique Constraints |
|-----------|------------|------------------|-------------------|
| users | $id | email (unique), role, status, created_at | email |
| salons | $id | owner_id, status, rating_avg, categories[], created_at | — |
| services | $id | salon_id+, status, category, created_at | — |
| staff | $id | salon_id+, role, status, user_id, created_at | — |
| bookings | $id | user_id, salon_id+, status, selected_date, payment_status, created_at | — |
| reviews | $id | salon_id+, rating, status, user_id, booking_id+, created_at | — |
| favorites | $id | user_id+salon_id (composite unique), created_at | [user_id, salon_id] |
| wallets | $id | user_id (unique), loyalty_points | user_id |
| wallet_transactions | $id | wallet_id+, type, user_id, reference_id, created_at | — |
| coupons | $id | code (unique), discount_type, active, expires_at, target_role | code |
| offers | $id | salon_id+, coupon_code, starts_at+, ends_at, active, created_by | — |
| notifications | $id | user_id+is_read, type, created_at | — |

---

### 2.3 Appwrite Security Rules (Per-Collection)

```javascript
// All collections follow this pattern:

read: [
  'role == "admin"',                    // Admin always has access
  'userId == data.user_id || userId == data.owner_id'  // Owners access their own
]

write: [
  'role == "admin"'                     // Admin always can modify
  'userId == data.user_id || userId == data.owner_id'  // Self-modification allowed where applicable
]

// Exceptions:
// salons: read = true (public discovery)
// services: read = true (public catalog)
// reviews: read = true (public visibility)
// coupons: read = true (public codes)
// offers: read = userId || role == "admin" || data.salon.status == "active"
```
