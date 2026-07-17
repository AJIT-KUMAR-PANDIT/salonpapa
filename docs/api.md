# API Reference

All endpoints are prefixed with `/api`. The full spec lives in `lib/api-spec/openapi.yaml`.

Base URL: `https://your-domain.replit.app/api`

---

## Authentication

> Current state: Mock user ID (`user-001`) used for all customer endpoints. Mock salon ID (`salon-001`) for dashboard endpoints. Real auth via Appwrite coming in Phase 1 — see [Appwrite Integration Guide](./appwrite-integration.md).

---

## Health

| Method | Path | Description |
|--------|------|-------------|
| GET | `/healthz` | Server health check |

---

## Categories

| Method | Path | Description |
|--------|------|-------------|
| GET | `/categories` | List all service categories |

**Response:** `Category[]`
```json
[{ "id": "cat-1", "name": "Hair", "icon": "scissors", "color": "#7B3FE4", "serviceCount": 48 }]
```

---

## Salons (Customer Discovery)

| Method | Path | Description |
|--------|------|-------------|
| GET | `/salons` | Search/list salons with filters |
| GET | `/salons/nearby` | Salons near a lat/lng |
| GET | `/salons/trending` | Most popular salons |
| GET | `/salons/featured` | Featured salon picks |
| GET | `/salons/:salonId` | Full salon profile |
| GET | `/salons/:salonId/services` | Salon's services |
| GET | `/salons/:salonId/staff` | Salon's staff members |
| GET | `/salons/:salonId/reviews` | Salon reviews |
| GET | `/salons/:salonId/gallery` | Salon gallery images |
| GET | `/salons/:salonId/slots` | Available time slots (requires `?date=YYYY-MM-DD`) |
| GET | `/salons/:salonId/offers` | Active promotions |

### Salon Search Parameters

| Param | Type | Description |
|-------|------|-------------|
| q | string | Full-text search |
| category | string | Filter by category |
| lat / lng | number | Geolocation (requires both) |
| radius | number | Search radius in km |
| minRating | number | Minimum rating (1–5) |
| maxPrice | number | Maximum service price |
| gender | string | `male` / `female` / `unisex` |
| sortBy | string | `rating` / `distance` / `price` / `popular` |
| page / limit | integer | Pagination |

---

## Bookings (Customer)

| Method | Path | Description |
|--------|------|-------------|
| GET | `/bookings` | List my bookings (filter: `?status=upcoming\|completed\|cancelled`) |
| POST | `/bookings` | Create new booking |
| GET | `/bookings/:bookingId` | Get booking details |
| PATCH | `/bookings/:bookingId` | Cancel or reschedule |

### Create Booking Request
```json
{
  "salonId": "salon-001",
  "serviceIds": ["svc-1", "svc-2"],
  "staffId": "staff-1",
  "date": "2026-07-20",
  "timeSlot": "10:30",
  "paymentMethod": "UPI",
  "couponCode": "SAVE10",
  "notes": "Please use organic products"
}
```

---

## Reviews

| Method | Path | Description |
|--------|------|-------------|
| POST | `/reviews` | Create review for completed booking |

---

## User Profile & Account

| Method | Path | Description |
|--------|------|-------------|
| GET | `/user/profile` | Get my profile |
| PATCH | `/user/profile` | Update my profile |
| GET | `/user/favorites` | My saved salons |
| POST | `/user/favorites` | Save a salon |
| DELETE | `/user/favorites/:salonId` | Remove from favorites |
| GET | `/user/wallet` | Wallet balance, coupons, transactions |
| GET | `/user/notifications` | Notifications (filter: `?unread=true`) |
| GET | `/user/dashboard` | Customer dashboard summary |

---

## Salon Dashboard (Owner)

| Method | Path | Description |
|--------|------|-------------|
| GET | `/salon/dashboard` | Dashboard stats + charts |
| GET | `/salon/bookings` | Salon's bookings |
| PATCH | `/salon/bookings/:id` | Update booking status |
| GET | `/salon/services` | Manage services |
| POST | `/salon/services` | Add service |
| PATCH | `/salon/services/:id` | Edit service |
| DELETE | `/salon/services/:id` | Remove service |
| GET | `/salon/staff` | Manage staff |
| POST | `/salon/staff` | Add staff member |
| PATCH | `/salon/staff/:id` | Edit staff member |
| DELETE | `/salon/staff/:id` | Remove staff member |
| GET | `/salon/settings` | Salon profile |
| PATCH | `/salon/settings` | Update salon profile |
| GET | `/salon/offers` | Salon offers |
| POST | `/salon/offers` | Create offer |

---

## Super Admin

| Method | Path | Description |
|--------|------|-------------|
| GET | `/admin/dashboard` | Platform-wide stats |
| GET | `/admin/salons` | All salons with status filter |
| POST | `/admin/salons` | Create salon |
| PATCH | `/admin/salons/:id` | Update/approve/suspend salon |
| DELETE | `/admin/salons/:id` | Delete salon |
| GET | `/admin/users` | All users with role filter |
| GET | `/admin/bookings` | All bookings |
| GET | `/admin/analytics` | Analytics (filter: `?period=7d\|30d\|90d\|1y`) |

---

## Error Responses

All errors follow this format:
```json
{ "error": "Human-readable error message" }
```

| Status | Meaning |
|--------|---------|
| 400 | Bad request — missing/invalid fields |
| 404 | Resource not found |
| 401 | Unauthorized (after auth is connected) |
| 403 | Forbidden — wrong role |
| 500 | Server error |
