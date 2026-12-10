# 04 — API Layer Design

## 4.1 Current Hook Interface (src/lib/api-client.ts)

The app uses a **custom hook layer** as its API abstraction. Currently all hooks return mock/stub data:

```typescript
// CURRENT STATE — stubbed, ready for backend integration

export function useListFavorites()           → { data: [], isLoading: false }
export function useGetUserProfile()           → { data: null, isLoading: false }
export function useGetSalon(id)               → { data: null, isLoading: false }
export function useListSalonServices(salonId) → { data: [], isLoading: false }
export function useListMyBookings(filters?)   → { data: [], isLoading: false }
export function useGetSalonTimeSlots(params)  → { data: [], isLoading: false }
export function useCreateBooking()            → { mutateAsync: async () => {}, isPending: false }
export function useGetBooking(id)             → { data: null, isLoading: false }
export function useListSalons(query?)         → { data: [], isLoading: false }
export function useGetWallet()                → { data: null, isLoading: false }
export function useListCategories()           → { data: [], isLoading: false }
export function useListNearbySalons(params)   → { data: [], isLoading: false }
export function useListTrendingSalons()       → { data: [], isLoading: false }
export function useListFeaturedSalons()       → { data: [], isLoading: false }
```

---

## 4.2 Proposed REST API Endpoints

### Auth
| Method | Endpoint | Description | Owner |
|--------|----------|-------------|-------|
| POST | `/api/auth/register` | User registration | — |
| POST | `/api/auth/login` | Email/password login | — |
| POST | `/api/auth/verify-otp` | OTP verification | — |
| POST | `/api/auth/logout` | Logout | All |

### Customer (B2C)
| Method | Endpoint | Description | Page Uses |
|--------|----------|-------------|-----------|
| GET | `/api/categories` | Service categories | `useListCategories` → Home |
| GET | `/api/salons/nearby?lat=&lng=&radius=` | Nearby salons | `useListNearbySalons` → Home |
| GET | `/api/salons/featured` | Featured salons | `useListFeaturedSalons` → Home |
| GET | `/api/salons/trending` | Trending salons | `useListTrendingSalons` → Home |
| GET | `/api/salons?q=&category=` | Search salons | `useListSalons` → Search |
| GET | `/api/salons/:id` | Salon detail + metadata | `useGetSalon` → SalonDetail |
| GET | `/api/salons/:id/services` | Salon service menu | `useListSalonServices` → SalonDetail |
| GET | `/api/salons/:id/time-slots?date=` | Available slots | `useGetSalonTimeSlots` → BookingFlow |
| POST | `/api/bookings` | Create booking | `useCreateBooking` → BookingFlow |
| GET | `/api/bookings?status=` | My bookings list | `useListMyBookings` → Bookings |
| GET | `/api/bookings/:id` | Booking detail | `useGetBooking` → BookingDetail |
| PUT | `/api/bookings/:id/cancel` | Cancel booking | BookingDetail |
| PUT | `/api/bookings/:id/reschedule` | Reschedule booking | BookingDetail |
| GET | `/api/favorites` | Saved salons | `useListFavorites` → Favorites |
| POST | `/api/favorites/:salonId` | Add to favorites | Favorites |
| DELETE | `/api/favorites/:salonId` | Remove from favorites | Favorites |
| GET | `/api/wallet` | Wallet balance + history | `useGetWallet` → Wallet |
| POST | `/api/wallet/topup` | Top up wallet | Wallet |
| GET | `/api/profile` | User profile | `useGetUserProfile` → Profile |
| PUT | `/api/profile` | Update profile | Profile |
| GET | `/api/notifications` | Notifications list | Notifications page |

### Partner Dashboard (B2B)
| Method | Endpoint | Description | Page Uses |
|--------|----------|-------------|-----------|
| GET | `/api/partner/overview` | KPIs + charts data | DashboardHome |
| GET | `/api/partner/bookings?period=` | Salon bookings | DashboardBookings |
| PUT | `/api/partner/bookings/:id/accept` | Accept booking | DashboardBookings |
| PUT | `/api/partner/bookings/:id/decline` | Decline booking | DashboardBookings |
| PUT | `/api/partner/bookings/:id/start` | Mark in-progress | DashboardBookings |
| PUT | `/api/partner/bookings/:id/complete` | Mark completed | DashboardBookings |
| GET | `/api/partner/services` | Service list | DashboardServices |
| POST | `/api/partner/services` | Create service | DashboardServices |
| PUT | `/api/partner/services/:id` | Update service | DashboardServices |
| DELETE | `/api/partner/services/:id` | Delete service | DashboardServices |
| GET | `/api/partner/staff` | Staff list | DashboardStaff |
| POST | `/api/partner/staff` | Add staff | DashboardStaff |
| PUT | `/api/partner/staff/:id` | Update staff | DashboardStaff |
| DELETE | `/api/partner/staff/:id` | Remove staff | DashboardStaff |
| GET | `/api/partner/offers` | Promotions list | DashboardOffers |
| POST | `/api/partner/offers` | Create promotion | DashboardOffers |
| GET | `/api/partner/reviews` | Salon reviews | DashboardReviews |
| PUT | `/api/partner/settings` | Update salon settings | DashboardSettings |

### Super Admin (B2A)
| Method | Endpoint | Description | Page Uses |
|--------|----------|-------------|-----------|
| GET | `/api/admin/overview` | Platform KPIs | AdminHome |
| GET | `/api/admin/salons?status=` | All salons | AdminSalons |
| PUT | `/api/admin/salons/:id/approve` | Approve salon | AdminSalons |
| PUT | `/api/admin/salons/:id/suspend` | Suspend salon | AdminSalons |
| GET | `/api/admin/users?role=` | All users | AdminUsers |
| PUT | `/api/admin/users/:id/role` | Change user role | AdminUsers |
| DELETE | `/api/admin/users/:id` | Delete user | AdminUsers |
| GET | `/api/admin/bookings?status=` | Platform bookings | AdminBookings |
| GET | `/api/admin/analytics/revenue` | Revenue trends | AdminAnalytics |
| GET | `/api/admin/analytics/users` | User growth | AdminAnalytics |

---

## 4.3 API Client Integration Strategy

When connecting to the backend, replace `api-client.ts`:

```typescript
// api-client.ts — current (stub) → proposed (Appwrite/REST)

// Current:
export function useListFavorites() { return { data: [], isLoading: false }; }

// Proposed (with TanStack Query):
export function useListSalons(query?: { q?: string; category?: string }) {
  return useQuery({
    queryKey: ['salons', query],
    queryFn: () => api.get('/api/salons', { params: query }),
  });
}

export function useCreateBooking() {
  return useMutation({
    mutationFn: (booking: CreateBookingInput) => api.post('/api/bookings', booking),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['bookings'] }),
  });
}
```
