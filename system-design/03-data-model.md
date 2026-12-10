# 03 — Data Model & Entity Relationship

## 3.1 Core Entities

Based on the application screens and hooks, here are the entities that need to exist in the backend:

```
┌──────────────────────────────────────────────────────────────────────┐
│                     ENTITY RELATIONSHIP DIAGRAM                       │
└──────────────────────────────────────────────────────────────────────┘

 ┌──────────────┐     ┌───────────────────┐     ┌───────────────┐
 │   USER       │     │     SALON         │     │   STAFF       │
 │──────────────│     │───────────────────│     │───────────────│
 │ id (PK)      │◄────│ owner_id (FK)     │────►│ salon_id(FK)  │
 │ name         │     │ id (PK)           │     │ id (PK)       │
 │ email        │     │ name              │     │ name          │
 │ phone        │     │ address           │     │ role          │
 │ photo_url    │     │ cover_image_url   │     │ status        │
 │ role         │     │ categories[]      │   └───────────────┘
 │ wallet_bal   │     │ rating_avg        │
 │ loyalty_pts  │     │ review_count      │
 │ created_at   │     │ hours_mon-fri     │
 └──────┬───────┘     │ hours_sat         │
        │             │ hours_sun         │
        │             │ website_url       │
        │             │ phone_url         │
        │             │ status            │
        │             │ created_at        │
        │             └────────┬──────────┘
        │                      │
        │           ┌──────────▼───────────┐     ┌───────────────┐
        │           │   SERVICE            │◄────│  STAFF        │
        │           │──────────────────────│     │  ASSIGN       │
        │           │ id (PK)              │     │───────────────│
        │           │ salon_id (FK)        │     │ staff_id(FK)  │
        │           │ name                 │     │ service_id(FK)│
        │           │ category             │     │ available     │
        │           │ price                │     └───────────────┘
        │           │ duration_minutes     │
        │           │ status               │
        │           └──────────────────────┘
        │
        │         ┌───────────────────────┐
        │         │    FAVORITE           │
        │         │───────────────────────│
        │         │ user_id (FK)          │
 ┌──────▼───────┐ │ salon_id (FK)       │
 │   WALLET     │ │ created_at          │
 │──────────────│ └───────────────────────┘
 │ id (PK)      │
 │ user_id(FK)  │         ┌───────────────────────┐
 │ balance      │         │    REVIEW             │
 │ loyalty_pts  │         │───────────────────────│
 │ created_at   │         │ id (PK)               │
 └──────────────┘         │ user_id (FK)          │
                          │ salon_id (FK)         │
        ┌─────────────────▼│ service_id (FK)       │
        │                  │ booking_id (FK)       │
        │           ┌──────▼───────────────────────┐
        │           │    BOOKING                   │
        │           │──────────────────────────────│
        └──────────►│ id (PK)                      │
                    │ user_id (FK)                 │
                    │ salon_id (FK)                │
                    │ status                       │
   ┌────────────────▼│ selected_date              │
   │                  │ selected_time_slot         │
   │   COUPON         │ services[] (JSON / join)   │
   │─────────────────│ staff_assignment[]          │
   │ id (PK)         │ subtotal                   │
   │ user_id (FK)    │ platform_fee                │
   │ code            │ total_amount                │
   │ discount_type   │ payment_method              │
   │ discount_value  │ payment_status              │
   │ title           │ created_at                  │
   │ expires_at      │ cancelled_at                │
   └─────────────────┘
```

---

## 3.2 Booking States

| State | Description | Transitions To |
|-------|-------------|---------------|
| `pending` | Created, awaiting partner approval | `confirmed`, `cancelled` |
| `confirmed` | Partner has approved | `in_progress` |
| `in_progress` | Service is underway | `completed`, `cancelled` |
| `completed` | Service finished | (terminal) |
| `cancelled` | Cancelled by customer or partner | (terminal) |

## 3.3 Salon Statuses

| Status | Description |
|--------|-------------|
| `active` | Live and accepting bookings |
| `pending` | Awaiting admin verification |
| `suspended` | Temporarily disabled by admin |

## 3.4 Entity Field Summary (Derived from Screens)

### User (Customer / Partner / Admin)
| Field | Type | Source |
|-------|------|--------|
| id | string/UUID | — |
| name | string | Profile page: "Emily Chen" |
| email | string | Profile: "emily.chen@example.com" |
| phone | string | "+1 (555) 123-4567" |
| photo_url | string | DiceBear API URL |
| role | enum: customer, partner, admin | Layout routing |
| wallet_balance | decimal | Wallet page: $124.50 |
| loyalty_points | int | Wallet: 450 PTS |

### Salon
| Field | Type | Source |
|-------|------|--------|
| id | string/UUID | — |
| name | string | "Luxe Beauty Studio" |
| address | string | "123 Market St, SF" |
| cover_image_url | string | Generated image paths |
| rating | float (0–5) | 4.8 |
| review_count | int | 124 |
| categories | string[] | ["Hair", "Makeup"] |
| hours | object | Mon-Fri 9-8, Sat 10-6, Sun Closed |
| website_url | string | Globe icon |
| phone | string | Phone icon |
| description | string | About tab |
| status | enum | Active/Pending/Suspended |

### Service
| Field | Type | Source |
|-------|------|--------|
| id | integer/UUID | — |
| salon_id | FK | Dashboard services page |
| name | string | "Premium Haircut" |
| category | string | "Hair", "Spa", "Beard" |
| price | decimal | $45, $180, $25, $90 |
| duration_minutes | int | 30–180 |
| status | enum: active, inactive | Dashboard table |

### Booking
| Field | Type | Source |
|-------|------|--------|
| id | string/UUID | — |
| customer_id | FK | Customer bookings |
| salon_id | FK | Salon detail |
| services | array | [{name, price, duration}] |
| date | date | Calendar selection |
| time_slot | string | "10:00 AM" |
| staff_name | string | "Sarah J." |
| total_amount | decimal | $69.50 (incl. fees) |
| status | enum | confirmed/pending/in_progress/completed/cancelled |
| payment_method | string | "Visa ****4242" |
| coupon_code | string? | Wallet coupons |

### Coupon
| Field | Type | Source |
|-------|------|--------|
| id | integer/UUID | — |
| code | string | "WELCOME20", "GLOWSPA15" |
| discount_type | enum: percentage, fixed | 20%, 15% |
| discount_value | decimal | 20, 15 |
| title | string | "20% off first booking" |
| user_id | FK? | Per-user or global |
