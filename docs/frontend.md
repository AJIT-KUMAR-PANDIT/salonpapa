# Frontend Guide

## Stack

- **React 18** + **Vite** + **TypeScript**
- **Wouter** for client-side routing
- **TanStack Query v5** for server state
- **Generated API hooks** from `@workspace/api-client-react`
- **Tailwind CSS v4** + **shadcn/ui** components
- **Framer Motion** for animations
- **Recharts** for data visualization
- **Lucide React** for icons

## Project Structure

```
artifacts/salonpapa/src/
├── pages/
│   ├── customer/         # Customer-facing pages
│   │   ├── Home.tsx
│   │   ├── Search.tsx
│   │   ├── SalonProfile.tsx
│   │   ├── Booking.tsx
│   │   ├── BookingSuccess.tsx
│   │   ├── Bookings.tsx
│   │   ├── BookingDetail.tsx
│   │   ├── Favorites.tsx
│   │   ├── Wallet.tsx
│   │   ├── Notifications.tsx
│   │   ├── Profile.tsx
│   │   └── Settings.tsx
│   ├── dashboard/        # Salon owner pages
│   │   ├── Dashboard.tsx
│   │   ├── Bookings.tsx
│   │   ├── Services.tsx
│   │   ├── Staff.tsx
│   │   ├── Offers.tsx
│   │   ├── Reviews.tsx
│   │   └── Settings.tsx
│   └── admin/            # Super admin pages
│       ├── AdminDashboard.tsx
│       ├── AdminSalons.tsx
│       ├── AdminUsers.tsx
│       ├── AdminBookings.tsx
│       └── AdminAnalytics.tsx
├── components/
│   ├── ui/               # shadcn/ui base components
│   ├── layout/           # Nav, sidebar, shells
│   └── shared/           # Domain-specific reusable components
├── lib/
│   ├── utils.ts          # cn(), formatters
│   └── appwrite.ts       # Appwrite client (added later)
└── App.tsx               # Router + providers
```

## Using API Hooks

All hooks are imported from `@workspace/api-client-react`:

```tsx
import {
  useListFeaturedSalons,
  useGetSalon,
  useCreateBooking,
  getGetSalonQueryKey,
} from "@workspace/api-client-react";

// Query
const { data: salons, isLoading } = useListFeaturedSalons();

// Query with params
const { data: salon } = useGetSalon(salonId, {
  query: { enabled: !!salonId }
});

// Mutation
const createBooking = useCreateBooking();
createBooking.mutate({
  data: { salonId, serviceIds, date, timeSlot }
});

// Cache invalidation after mutation
queryClient.invalidateQueries({ queryKey: getGetSalonQueryKey(salonId) });
```

## Color System

The SalonPapa color palette is defined in `src/index.css`:

| Token | Value | Usage |
|-------|-------|-------|
| `--color-primary` | #7B3FE4 | Buttons, active states, CTAs |
| `--color-primary-dark` | #5A24B5 | Hover states, gradient end |
| `--color-primary-light` | #B784FF | Backgrounds, chips |
| `--color-accent` | #DCC7FF | Soft highlights |
| `--color-background` | #FAF8FF | Page background |
| `--color-gold` | #F5B301 | Star ratings |

## Typography

```css
--font-heading: 'Poppins', sans-serif;  /* Bold headings */
--font-body: 'Inter', sans-serif;        /* Body text, buttons */
```

## Key UI Patterns

### Loading Skeletons
Always show skeletons (not spinners) while data loads:
```tsx
if (isLoading) return <SalonCardSkeleton />;
```

### Responsive Layout
Customer app is mobile-first with max-width container on desktop:
```tsx
<div className="max-w-[430px] mx-auto min-h-screen bg-background">
  {/* Mobile-first content */}
</div>
```

### Gradient Buttons
Primary CTA buttons use the brand gradient:
```tsx
<button className="bg-gradient-to-r from-[#7B3FE4] to-[#5A24B5] text-white rounded-full px-6 py-3">
  Book Now
</button>
```

### Framer Motion Animations
All cards and list items animate in with stagger:
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: index * 0.1 }}
>
  <SalonCard salon={salon} />
</motion.div>
```

## Adding a New Page

1. Create the page component in `src/pages/`
2. Add the route in `src/App.tsx`
3. Add a navigation link in the relevant nav component

## Regenerating API Types

After changing `lib/api-spec/openapi.yaml`:
```bash
pnpm --filter @workspace/api-spec run codegen
```

Then restart the dev server.
