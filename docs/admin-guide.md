# Admin Guide

## Super Admin Portal

Access the super admin portal at `/admin`. This portal provides platform-wide management capabilities.

## Capabilities

### Dashboard (`/admin`)
- Platform statistics: total salons, users, bookings, revenue
- Salon status breakdown (active/pending/suspended)
- Revenue trend chart (last 30 days)
- Top cities by bookings
- Recent salon registrations and bookings

### Salon Management (`/admin/salons`)
- View all salons with status filtering
- Approve pending salons (change status: `pending` → `active`)
- Suspend active salons (change status: `active` → `suspended`)
- Create new salons and assign owners
- Delete salons

#### Salon Approval Workflow
1. Salon owner registers → salon created with `status: pending`
2. Admin reviews in `/admin/salons?status=pending`
3. Admin approves → `PATCH /api/admin/salons/:id` with `{ status: "active" }`
4. Salon is now visible to customers

### User Management (`/admin/users`)
- View all users by role (customer/salon_owner/admin)
- Monitor account status

### Booking Management (`/admin/bookings`)
- View all platform bookings
- Filter by status and salon

### Analytics (`/admin/analytics`)
- Revenue trends (7d / 30d / 90d / 1y)
- Booking volume charts
- Salon growth tracking
- Category breakdown (which services are most popular)
- Top performing salons

## Salon Owner Dashboard

Access the salon dashboard at `/dashboard`. Only salon owners see this portal.

### Dashboard Overview (`/dashboard`)
- Today's booking count and revenue
- Week/month revenue totals
- Revenue trend chart
- Top performing services
- Recent bookings table

### Booking Management (`/dashboard/bookings`)
Status transitions:
- `confirmed` → `in_progress` (customer has arrived)
- `in_progress` → `completed` (service done)
- `confirmed` → `no_show` (customer didn't arrive)
- Any → `cancelled` (with reason)

### Service Management (`/dashboard/services`)
- Add/edit/remove services
- Toggle service availability (e.g., take off menu temporarily)
- Set original price for showing discounts

### Staff Management (`/dashboard/staff`)
- Add/edit/remove staff
- Toggle availability
- Track experience and specialties

### Offers & Promotions (`/dashboard/offers`)
- Create percentage or fixed-amount discounts
- Set minimum order values and discount caps
- Set expiry dates
- Generate coupon codes

### Salon Settings (`/dashboard/settings`)
- Update salon profile, description, contact info
- Set opening hours per day
- Manage service categories and amenities
- Upload cover image and logo

## Role Assignment

To assign admin role to a user (currently via direct DB update):
```sql
UPDATE users SET role = 'admin' WHERE phone = '+919876543210';
```

To assign salon_owner role:
```sql
UPDATE users SET role = 'salon_owner' WHERE phone = '+919812345678';
```

Once Appwrite auth is integrated, role assignment will be managed through Appwrite Teams or Labels.
