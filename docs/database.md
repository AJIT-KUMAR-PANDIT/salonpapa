# Database Schema

SalonPapa uses PostgreSQL with Drizzle ORM. All tables are defined in `lib/db/src/schema/`.

## Tables

### `users`
Stores all platform users (customers, salon owners, admins).

| Column | Type | Description |
|--------|------|-------------|
| id | text (PK) | UUID |
| name | text | Display name |
| phone | text (unique) | Phone number (primary auth) |
| email | text | Optional email |
| photo | text | Avatar URL |
| role | enum | `customer` \| `salon_owner` \| `admin` |
| gender | text | Optional |
| dob | text | Date of birth (YYYY-MM-DD) |
| loyalty_points | integer | Loyalty rewards balance |
| total_bookings | integer | Lifetime bookings count |
| is_active | text | `"true"` / `"false"` |
| created_at | timestamp | |

### `salons`
Salon profiles managed by salon owners, approved by admin.

| Column | Type | Description |
|--------|------|-------------|
| id | text (PK) | UUID |
| owner_id | text | FK → users.id |
| name | text | Salon display name |
| description | text | About the salon |
| phone | text | Contact number |
| email | text | Contact email |
| address | text | Full street address |
| city | text | City |
| state | text | State |
| pincode | text | PIN / ZIP code |
| lat / lng | numeric | Geolocation |
| cover_image | text | Hero photo URL |
| logo_image | text | Logo URL |
| categories | text[] | Service categories offered |
| rating | numeric(3,2) | Average rating (0–5) |
| review_count | integer | Total reviews |
| gender | enum | `male` \| `female` \| `unisex` |
| status | enum | `active` \| `pending` \| `suspended` |
| is_open | text | Current open status |
| amenities | text[] | e.g. ["WiFi", "Parking"] |
| tags | text[] | Searchable tags |
| opening_hours_json | text | JSON array of DayHours |
| created_at | timestamp | |

### `categories`
Service category taxonomy.

| Column | Type | Description |
|--------|------|-------------|
| id | text (PK) | |
| name | text | e.g. "Hair", "Nails" |
| icon | text | Lucide icon name |
| color | text | Hex color for category chip |
| service_count | integer | Total services in category |

### `services`
Services offered by a salon.

| Column | Type | Description |
|--------|------|-------------|
| id | text (PK) | |
| salon_id | text | FK → salons.id |
| name | text | Service name |
| description | text | Optional |
| price | numeric(10,2) | Current price |
| original_price | numeric(10,2) | Strike-through price (for discounts) |
| duration_minutes | integer | Appointment duration |
| category | text | Service category |
| image | text | Service photo |
| is_popular | text | Boolean flag |
| is_available | text | Availability toggle |

### `staff`
Staff members working at a salon.

| Column | Type | Description |
|--------|------|-------------|
| id | text (PK) | |
| salon_id | text | FK → salons.id |
| name | text | Staff member name |
| role | text | e.g. "Senior Stylist" |
| photo | text | Portrait URL |
| bio | text | Short description |
| experience_years | integer | Years of experience |
| rating | numeric(3,2) | Average rating |
| review_count | integer | |
| specialties | text[] | e.g. ["Balayage", "Keratin"] |
| is_available | text | Availability toggle |

### `bookings`
Customer appointments at salons.

| Column | Type | Description |
|--------|------|-------------|
| id | text (PK) | |
| user_id | text | FK → users.id |
| salon_id | text | FK → salons.id |
| salon_name | text | Denormalized for display |
| salon_image | text | Denormalized |
| salon_address | text | Denormalized |
| staff_id | text | Optional FK → staff.id |
| staff_name | text | Denormalized |
| services_json | text | JSON array of booked services |
| booking_date | date | YYYY-MM-DD |
| time_slot | text | e.g. "10:30" |
| total_amount | numeric(10,2) | Before discount |
| discount | numeric(10,2) | Discount amount |
| final_amount | numeric(10,2) | Amount charged |
| status | enum | `pending` \| `confirmed` \| `in_progress` \| `completed` \| `cancelled` \| `no_show` |
| payment_status | enum | `pending` \| `paid` \| `refunded` |
| payment_method | text | e.g. "UPI", "card" |
| notes | text | Customer notes |
| coupon_code | text | Applied coupon |

### `reviews`
Post-booking reviews from customers.

| Column | Type | Description |
|--------|------|-------------|
| id | text (PK) | |
| user_id | text | FK → users.id |
| user_name | text | Denormalized |
| salon_id | text | FK → salons.id |
| booking_id | text (unique) | One review per booking |
| rating | numeric(2,1) | 1.0 – 5.0 |
| comment | text | Review text |
| images | text[] | Photo URLs |
| tags | text[] | e.g. ["Clean", "Friendly"] |
| reply | text | Salon's reply |

### `gallery`
Salon photo gallery.

| Column | Type | Description |
|--------|------|-------------|
| id | text (PK) | |
| salon_id | text | FK → salons.id |
| url | text | Photo URL |
| caption | text | Optional |
| category | text | e.g. "Hair", "Interior" |

### `offers`
Promotions and coupons.

| Column | Type | Description |
|--------|------|-------------|
| id | text (PK) | |
| salon_id | text | NULL = platform-wide offer |
| title | text | Offer name |
| code | text | Coupon code |
| discount_type | text | `percentage` \| `fixed` |
| discount_value | numeric | Amount or % |
| min_order_value | numeric | Minimum cart value |
| max_discount | numeric | Cap on discount amount |
| valid_until | date | Expiry date |
| is_active | text | Active toggle |

### `favorites`
Customer's saved/bookmarked salons.

| Column | Type | Description |
|--------|------|-------------|
| id | text (PK) | |
| user_id | text | FK → users.id |
| salon_id | text | FK → salons.id |

### `notifications`
In-app notifications for customers.

| Column | Type | Description |
|--------|------|-------------|
| id | text (PK) | |
| user_id | text | FK → users.id |
| title | text | Notification title |
| message | text | Body text |
| type | enum | `booking` \| `offer` \| `reminder` \| `system` \| `review` |
| is_read | text | Boolean |
| image_url | text | Optional thumbnail |
| action_url | text | Deep link |

### `wallet_transactions`
Wallet credit/debit history.

| Column | Type | Description |
|--------|------|-------------|
| id | text (PK) | |
| user_id | text | FK → users.id |
| type | enum | `credit` \| `debit` |
| amount | numeric(10,2) | |
| description | text | e.g. "Booking refund" |
| booking_id | text | Optional FK |

## Commands

```bash
# Push schema to development database
pnpm --filter @workspace/db run push

# Force push (drops conflicting columns)
pnpm --filter @workspace/db run push-force

# Typecheck libs
pnpm run typecheck:libs
```
