# SALONPAPA — LOW-LEVEL DESIGN (LLD) Part 2

---

## 3. API Contract Specifications

### 3.1 Auth Endpoints

#### POST `/api/auth/register`

**Request:**
```json
{
  "name": "Emily Chen",
  "email": "emily@example.com",
  "phone": "+15551234567",
  "password": "securePassword123!",
  "role": "customer"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "userId": "usr_abc123",
    "email": "emily@example.com",
    "role": "customer",
    "walletBalance": 0.00,
    "loyaltyPoints": 0
  },
  "message": "Registration successful. Please verify your email."
}
```

**Error Responses:**
| Status | Body | Condition |
|--------|------|-----------|
| 400 | `{ "error": "Email already registered" }` | Duplicate email |
| 400 | `{ "error": "Password must be at least 8 characters" }` | Weak password |
| 422 | `{ "error": "Invalid role: invalid_role" }` | Role not in enum |

---

#### POST `/api/auth/login`

**Request:**
```json
{
  "email": "emily@example.com",
  "password": "securePassword123!"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "userId": "usr_abc123",
    "sessionToken": "sess_xyz789",
    "role": "customer",
    "name": "Emily Chen"
  },
  "expiresAt": "2026-12-17T15:30:00Z"
}
```

---

#### POST `/api/auth/verify-otp`

**Request:**
```json
{
  "email": "emily@example.com",
  "otp": "123456"
}
```

**Response (200 OK):**
```json
{ "success": true, "verified": true }
```

---

#### POST `/api/auth/logout`

**Headers:** `Authorization: Bearer <sessionToken>`

**Response (200 OK):**
```json
{ "success": true, "message": "Logged out" }
```

---

### 3.2 Customer (B2C) Endpoints

#### GET `/api/categories`

**Query Params:** None

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    { "id": "cat_1", "name": "Hair" },
    { "id": "cat_2", "name": "Nails" },
    { "id": "cat_3", "name": "Skin" },
    { "id": "cat_4", "name": "Makeup" },
    { "id": "cat_5", "name": "Spa" },
    { "id": "cat_6", "name": "Beard" },
    { "id": "cat_7", "name": "Massage" },
    { "id": "cat_8", "name": "Waxing" }
  ]
}
```

---

#### GET `/api/salons/nearby`

**Query Params:**
| Param | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| lat | float | Yes | — | User latitude |
| lng | float | Yes | — | User longitude |
| radius | integer | No | 10 | Search radius in km (max: 50) |

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "salon_abc1",
      "name": "Luxe Beauty Studio",
      "address": "123 Market St, San Francisco",
      "coverImage": "https://storage.appwrite.io/salon-covers/abc1.jpg",
      "rating": 4.8,
      "reviewCount": 124,
      "distance": 1.2,
      "categories": ["Hair", "Makeup"],
      "minPrice": 45
    },
    {
      "id": "salon_def2",
      "name": "Urban Glow Spa",
      "address": "456 Mission St, San Francisco",
      "coverImage": "https://storage.appwrite.io/salon-covers/def2.jpg",
      "rating": 4.9,
      "reviewCount": 89,
      "distance": 2.1,
      "categories": ["Skin", "Spa"],
      "minPrice": 60
    }
  ],
  "pagination": { "total": 45, "page": 1, "perPage": 20 }
}
```

---

#### GET `/api/salons/featured`

**Response (200 OK):** Returns array of featured salon objects (same schema as nearby).

---

#### GET `/api/salons/trending`

**Response (200 OK):** Returns array of trending salon objects. Trending determined by: bookings in last 7 days DESC, limit 10.

---

#### GET `/api/salons`

**Query Params:**
| Param | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| q | string | No | "" | Full-text search query |
| category | string | No | "" | Filter by single category |
| categories | string | No | "" | Comma-separated multi-category filter |
| rating_min | float | No | 0.0 | Minimum rating filter (0–5) |
| price_max | decimal | No | — | Maximum service price |
| sort_by | enum | No | "rating" | `rating`, `distance`, `price_low`, `price_high`, `newest` |
| page | integer | No | 1 | Page number |
| per_page | integer | No | 20 | Results per page (max: 50) |

**Response (200 OK):**
```json
{
  "success": true,
  "data": [ /* salon card objects */ ],
  "pagination": { "total": 45, "page": 1, "perPage": 20, "totalPages": 3 }
}
```

---

#### GET `/api/salons/:id`

**Path Params:** `id` (string, salon UUID)

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "salon_abc1",
    "name": "Luxe Beauty Studio",
    "address": "123 Market Street, San Francisco, CA",
    "coverImage": "https://storage.appwrite.io/salon-covers/abc1.jpg",
    "galleryImages": [
      "https://storage.appwrite.io/salon-gallery/abc1-1.jpg",
      "https://storage.appwrite.io/salon-gallery/abc1-2.jpg"
    ],
    "rating": 4.8,
    "reviewCount": 124,
    "description": "Experience luxury and relaxation...",
    "hours": {
      "mon_fri": "9:00 AM - 8:00 PM",
      "sat": "10:00 AM - 6:00 PM",
      "sun": "Closed"
    },
    "websiteUrl": "https://luxebeauty.example.com",
    "phone": "+15559876543",
    "status": "active",
    "isFavorite": false,
    "categories": ["Hair", "Makeup"]
  }
}
```

**Error Responses:**
| Status | Body | Condition |
|--------|------|-----------|
| 404 | `{ "error": "Salon not found" }` | Invalid or suspended salon ID |

---

#### GET `/api/salons/:id/services`

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "svc_1",
      "salonId": "salon_abc1",
      "name": "Premium Haircut & Blowdry",
      "category": "Hair",
      "price": 45.00,
      "durationMinutes": 45,
      "description": "Professional haircut with blowdry styling.",
      "status": "active"
    },
    {
      "id": "svc_2",
      "salonId": "salon_abc1",
      "name": "Hair Coloring & Highlights",
      "category": "Hair",
      "price": 120.00,
      "durationMinutes": 90,
      "status": "active"
    }
  ]
}
```

---

#### GET `/api/salons/:id/time-slots`

**Query Params:**
| Param | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| date | string (YYYY-MM-DD) | Yes | — | Target date |

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "date": "2026-12-15",
    "salonId": "salon_abc1",
    "slots": [
      { "timeSlot": "09:00 AM", "available": false },
      { "timeSlot": "09:30 AM", "available": true },
      { "timeSlot": "10:00 AM", "available": true },
      { "timeSlot": "10:30 AM", "available": false },
      { "timeSlot": "11:00 AM", "available": true },
      { "timeSlot": "11:30 AM", "available": true },
      { "timeSlot": "01:00 PM", "available": true },
      { "timeSlot": "01:30 PM", "available": false },
      { "timeSlot": "02:00 PM", "available": true },
      { "timeSlot": "03:00 PM", "available": true },
      { "timeSlot": "04:00 PM", "available": true },
      { "timeSlot": "05:00 PM", "available": false }
    ],
    "maxConcurrentStaff": 4,
    "existingBookingsOnDate": 3
  }
}
```

---

#### POST `/api/bookings` (Mutation)

**Request:**
```json
{
  "salonId": "salon_abc1",
  "serviceIds": ["svc_1", "svc_2"],
  "date": "2026-12-15",
  "timeSlot": "10:00 AM",
  "paymentMethod": "wallet",
  "couponCode": "WELCOME20"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "bookingId": "bk_abc123",
    "status": "confirmed",
    "totalAmount": 144.00,
    "discountApplied": 24.00,
    "paymentStatus": "paid"
  },
  "message": "Booking confirmed successfully."
}
```

**Error Responses:**
| Status | Body | Condition |
|--------|------|-----------|
| 400 | `{ "error": "Selected time slot is no longer available" }` | Slot grabbed between select and confirm |
| 400 | `{ "error": "Insufficient wallet balance", "required": 120.00, "balance": 50.00 }` | Wallet top-up needed |
| 404 | `{ "error": "Salon is not accepting bookings" }` | Salon closed or suspended |
| 422 | `{ "error": "Invalid coupon code" }` | Expired or used coupon |
| 500 | `{ "error": "Booking failed, please try again" }` | Payment processing error |

---

#### GET `/api/bookings`

**Query Params:** `status` (`upcoming`, `completed`, `cancelled`)

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "bk_abc123",
      "salonName": "Luxe Beauty Studio",
      "salonImage": "https://storage.appwrite.io/salon-covers/abc1.jpg",
      "date": "2026-12-15",
      "timeSlot": "10:00 AM",
      "services": [
        { "name": "Premium Haircut", "price": 45.00 },
        { "name": "Beard Trim", "price": 20.00 }
      ],
      "totalAmount": 69.50,
      "status": "confirmed"
    }
  ]
}
```

---

#### GET `/api/bookings/:id`

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "bk_abc123",
    "salonName": "Luxe Beauty Studio",
    "salonImage": "...",
    "salonAddress": "123 Market Street, San Francisco",
    "date": "2026-12-15",
    "timeSlot": "10:00 AM",
    "services": [
      { "name": "Premium Haircut & Blowdry", "price": 45.00, "durationMinutes": 45 }
    ],
    "totalAmount": 69.50,
    "status": "confirmed",
    "staffName": "Sarah J.",
    "paymentMethod": "Visa ****4242",
    "cancellationPolicy": "Free cancellation up to 2 hours before appointment."
  }
}
```

---

#### PUT `/api/bookings/:id/cancel`

**Request:**
```json
{
  "reason": "Changed my mind"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": { "status": "cancelled", "refundAmount": 69.50 },
  "message": "Booking cancelled successfully."
}
```

---

#### PUT `/api/bookings/:id/reschedule`

**Request:**
```json
{
  "newDate": "2026-12-16",
  "newTimeSlot": "02:00 PM"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": { "status": "confirmed", "date": "2026-12-16", "timeSlot": "02:00 PM" }
}
```

---

#### GET `/api/favorites`

**Response (200 OK):** Returns array of favorite salon objects.

---

#### POST `/api/favorites/:salonId`

**Response (201 Created):** `{ "success": true, "message": "Added to favorites" }`

#### DELETE `/api/favorites/:salonId`

**Response (200 OK):** `{ "success": true, "message": "Removed from favorites" }`

---

#### GET `/api/wallet`

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "balance": 124.50,
    "loyaltyPoints": 450,
    "transactions": [
      { "id": "tx_1", "description": "Added to wallet", "amount": 50.00, "type": "credit", "date": "2023-10-20" },
      { "id": "tx_2", "description": "Luxe Beauty Studio", "amount": -45.00, "type": "debit", "date": "2023-10-15" },
      { "id": "tx_3", "description": "Cashback received", "amount": 4.50, "type": "credit", "date": "2023-10-15" }
    ],
    "coupons": [
      { "id": "cpn_1", "code": "WELCOME20", "discountValue": 20, "discountType": "percentage", "title": "20% off first booking" },
      { "id": "cpn_2", "code": "GLOWSPA15", "discountValue": 15, "discountType": "percentage", "title": "15% off Spa Services" }
    ]
  }
}
```

---

#### POST `/api/wallet/topup`

**Request:**
```json
{ "amount": 100.00, "paymentGateway": "stripe" }
```

**Response (200 OK):**
```json
{ "success": true, "transactionId": "tx_4", "newBalance": 224.50 }
```

---

#### GET `/api/profile`

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "name": "Emily Chen",
    "email": "emily@example.com",
    "phone": "+15551234567",
    "photo": "https://api.dicebear.com/7.x/notionists/svg?seed=Felix...",
    "totalBookings": 12,
    "memberSince": "2023-01-15"
  }
}
```

---

#### PUT `/api/profile`

**Request:**
```json
{
  "name": "Emily Chen-Patel",
  "phone": "+15559876543"
}
```

**Response (200 OK):** `{ "success": true, "message": "Profile updated" }`

---

#### GET `/api/notifications`

**Query Params:** `is_read` (`true`, `false`), `limit` (default: 50)

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "ntf_1",
      "title": "Booking Confirmed",
      "body": "Your appointment at Luxe Beauty Studio is confirmed for Dec 15.",
      "type": "booking_confirmed",
      "isRead": false,
      "data": { "salonId": "salon_abc1", "bookingId": "bk_abc123" },
      "createdAt": "2026-12-10T10:30:00Z"
    }
  ],
  "unreadCount": 3
}
```

---

### 3.3 Partner (B2B) Endpoints

#### GET `/api/partner/overview`

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "todayBookings": 12,
    "yesterdayBookings": 10,
    "weekRevenue": 4850.00,
    "weekRevenueChange": 14.0,
    "activeStaff": 6,
    "totalStaff": 8,
    "avgRating": 4.8,
    "reviewCount": 124,
    "revenueThisWeek": [
      { "day": "Mon", "value": 1200 },
      { "day": "Tue", "value": 1400 },
      { "day": "Wed", "value": 1100 },
      { "day": "Thu", "value": 1800 },
      { "day": "Fri", "value": 2400 },
      { "day": "Sat", "value": 3200 },
      { "day": "Sun", "value": 2800 }
    ],
    "topServices": [
      { "name": "Haircut", "bookings": 145 },
      { "name": "Coloring", "bookings": 86 },
      { "name": "Balayage", "bookings": 64 },
      { "name": "Blowout", "bookings": 52 }
    ]
  }
}
```

---

#### GET `/api/partner/bookings?period=today`

**Query Params:** `period` (`today`, `upcoming`, `past`)

**Response (200 OK):** Returns array of booking objects with partner-specific fields:
```json
{ "id": "bk_1024", "customer": "Emily Chen", "service": "Premium Haircut", "date": "Today, 10:00 AM", "status": "confirmed", "amount": 45.00 }
```

---

#### PUT `/api/partner/bookings/:id/accept`

**Response (200 OK):** `{ "success": true, "status": "confirmed" }`

#### PUT `/api/partner/bookings/:id/decline`

**Request:** `{ "reason": "Staff unavailable" }`

**Response (200 OK):** `{ "success": true, "status": "cancelled" }`

---

#### GET `/api/partner/services`

**Response (200 OK):** Returns array of service objects for the partner's salon.

---

#### POST `/api/partner/services`

**Request:**
```json
{
  "name": "Keratin Hair Treatment",
  "category": "Hair",
  "price": 150.00,
  "durationMinutes": 120,
  "description": "Professional keratin smoothing treatment."
}
```

**Response (201 Created):** `{ "success": true, "id": "svc_5" }`

---

#### PUT `/api/partner/services/:id`

**Request:** Partial update object. Same schema as POST.

**Response (200 OK):** `{ "success": true, "message": "Service updated" }`

---

#### DELETE `/api/partner/services/:id`

**Response (200 OK):** `{ "success": true, "message": "Service deleted" }`

---

### 3.4 Admin (B2A) Endpoints

#### GET `/api/admin/overview`

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "totalRevenue": 349000.00,
    "revenueChange": 12.5,
    "activeSalons": 184,
    "newSalonsThisMonth": 16,
    "totalUsers": 12450,
    "newUsersThisMonth": 840,
    "totalBookings": 45231,
    "bookingChange": 5.2,
    "salonStatusBreakdown": { "active": 184, "pending": 24, "suspended": 8 },
    "platformRevenueTrend": [
      { "month": "Jan", "revenue": 45000, "salons": 120 },
      { "month": "Feb", "revenue": 52000, "salons": 135 }
    ]
  }
}
```

---

#### GET `/api/admin/salons?status=active`

**Query Params:** `status` (all/active/pending/suspended), `search`, `page`, `perPage`

**Response (200 OK):** Array of salon objects with admin extras: `{ ownerEmail, approvalStatus, suspensionReason }`.

---

#### PUT `/api/admin/salons/:id/approve`

**Response (200 OK):** `{ "success": true, "status": "active" }`

#### PUT `/api/admin/salons/:id/suspend`

**Request:** `{ "reason": "Policy violation" }`

**Response (200 OK):** `{ "success": true, "status": "suspended" }`

---

#### GET `/api/admin/users?role=customer`

**Query Params:** `role` (customer/partner/admin), `search`, `page`, `perPage`

---

#### PUT `/api/admin/users/:id/role`

**Request:** `{ "newRole": "partner" }`

**Response (200 OK):** `{ "success": true, "role": "partner" }`

---

#### DELETE `/api/admin/users/:id`

**Response (200 OK):** `{ "success": true, "message": "User deleted" }`

---

#### GET `/api/admin/bookings?status=confirmed`

**Query Params:** `status`, `salon_id`, `date_from`, `date_to`

---

#### GET `/api/admin/analytics/revenue`

**Query Params:** `range` (`daily`, `weekly`, `monthly`), `from`, `to`

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "chartData": [
      { "date": "2026-12-01", "revenue": 4500, "bookings": 95 },
      { "date": "2026-12-02", "revenue": 5200, "bookings": 110 }
    ],
    "summary": { "totalRevenue": 349000, "totalBookings": 45231, "avgBookingValue": 7.71 }
  }
}
```

---

## 4. Booking Engine — Algorithm Specification

### 4.1 Time Slot Availability Calculation

**Algorithm:** For each predefined time slot on a given date:

```javascript
/**
 * Calculate availability for all time slots on a given date.
 *
 * @param {string} salonId - Salon identifier
 * @param {string} date - Target date (YYYY-MM-DD)
 * @param {Array<{timeSlot: string, durationMinutes: number}>} predefinedSlots - Available time window
 * @param {number} maxConcurrentStaff - Number of stylists/stations at the salon
 * @returns {Array<{timeSlot: string, available: boolean, remainingCapacity: number}>}
 */
function calculateTimeSlotAvailability(salonId, date, predefinedSlots, maxConcurrentStaff) {
  // Step 1: Fetch all confirmed + in-progress bookings for this salon on this date
  const existingBookings = db.query('bookings', {
    conditions: [
      ['salon_id', '=', salonId],
      ['selected_date', '=', date],
      ['status', 'in', ['confirmed', 'in_progress']]
    ]
  });

  // Step 2: Build occupancy map per slot
  const occupancyMap = {};  // { timeSlot: count_of_overlapping_bookings }

  predefinedSlots.forEach(slot => {
    occupancyMap[slot.timeSlot] = 0;
  });

  existingBookings.forEach(booking => {
    const bookedSlotTime = parseTimeToMinutes(booking.selected_time_slot);
    const bookingDuration = getBookingDurationMinutes(booking); // Sum of service durations

    // Mark all slots that overlap with this booking's time window
    predefinedSlots.forEach(slot => {
      const slotTime = parseTimeToMinutes(slot.timeSlot);
      // A slot overlaps if the booking started within the slot's window
      // and is still ongoing at the slot time
      if (slotTime >= bookedSlotTime && slotTime < bookedSlotTime + bookingDuration) {
        occupancyMap[slot.timeSlot] = Math.min(occupancyMap[slot.timeSlot] + 1, maxConcurrentStaff);
      }
    });
  });

  // Step 3: Determine availability
  return predefinedSlots.map(slot => ({
    timeSlot: slot.timeSlot,
    available: occupancyMap[slot.timeSlot] < maxConcurrentStaff,
    remainingCapacity: Math.max(0, maxConcurrentStaff - occupancyMap[slot.timeSlot])
  }));
}

function parseTimeToMinutes(timeStr) {
  // "10:00 AM" → 600
  const [time, period] = timeStr.split(' ');
  let [hours, minutes] = time.split(':').map(Number);
  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;
  return hours * 60 + minutes;
}
```

### 4.2 Booking Confirmation Logic

```javascript
/**
 * Validate and confirm a booking request.
 *
 * @param {object} bookingRequest - { salonId, serviceIds, date, timeSlot, ... }
 * @returns {Promise<{success: boolean, data?: object, error?: string}>}
 */
async function confirmBooking(bookingRequest) {
  const { salonId, serviceIds, date, timeSlot, userId, paymentMethod, couponCode } = bookingRequest;

  // Validation 1: Salon exists and is active
  const salon = await db.get('salons', salonId);
  if (!salon || salon.status !== 'active') {
    return { success: false, error: 'Salon is not accepting bookings' };
  }

  // Validation 2: Service IDs are valid and belong to this salon
  const services = await Promise.all(serviceIds.map(id => db.get('services', id)));
  if (services.some(s => !s || s.salon_id !== salonId || s.status !== 'active')) {
    return { success: false, error: 'One or more services are unavailable' };
  }

  // Validation 3: Time slot is available (race-condition guard)
  const availability = await calculateTimeSlotAvailability(salonId, date, predefinedSlots, salon.maxConcurrentStaff);
  const targetSlot = availability.find(s => s.timeSlot === timeSlot);
  if (!targetSlot || !targetSlot.available) {
    return { success: false, error: 'Selected time slot is no longer available' };
  }

  // Validation 4: Date is not in the past
  if (new Date(date) < new Date(Date.now() - 86400000)) {
    return { success: false, error: 'Cannot book for a past date' };
  }

  // Validation 5: Coupon validation (if provided)
  let discount = 0;
  if (couponCode) {
    const coupon = await db.get('coupons', { code: couponCode });
    if (!coupon || !coupon.active || coupon.expires_at < new Date() || (coupon.max_uses && coupon.current_uses >= coupon.max_uses)) {
      return { success: false, error: 'Invalid coupon code' };
    }
    const subtotal = services.reduce((sum, s) => sum + s.price, 0);
    discount = coupon.discount_type === 'percentage'
      ? subtotal * (coupon.discount_value / 100)
      : coupon.discount_value;
  }

  // Step 6: Calculate totals
  const subtotal = services.reduce((sum, s) => sum + s.price, 0);
  const platformFee = subtotal * 0.05; // 5% platform commission
  const totalAmount = Math.max(0, subtotal - discount + platformFee);

  // Step 7: Payment processing
  let paymentStatus = 'paid';
  if (paymentMethod === 'wallet') {
    const wallet = await db.get('wallets', { user_id: userId });
    if (wallet.balance < totalAmount) {
      return { success: false, error: 'Insufficient wallet balance', required: totalAmount, balance: wallet.balance };
    }
    // Deduct from wallet (atomic transaction)
    await db.update('wallets', wallet.$id, {
      balance: wallet.balance - totalAmount,
      updated_at: new Date().toISOString()
    });
    // Record transaction
    await db.create('wallet_transactions', {
      wallet_id: wallet.$id,
      user_id: userId,
      description: `Booking at ${salon.name}`,
      amount: -totalAmount,
      type: 'booking_debit',
      reference_id: null  // Will be updated after booking creation
    });
  } else if (paymentMethod === 'card') {
    const paymentResult = await paymentGateway.charge({
      amount: totalAmount,
      method: paymentMethod,
      customerId: userId
    });
    paymentStatus = paymentResult.status;
  }

  // Step 8: Create booking document
  const booking = await db.create('bookings', {
    user_id: userId,
    salon_id: salonId,
    status: 'confirmed',
    selected_date: date,
    selected_time_slot: timeSlot,
    services: services.map(s => ({ service_id: s.$id, name: s.name, price: s.price, duration_minutes: s.duration_minutes })),
    staff_name: null,  // Salon partner assigns later
    subtotal,
    platform_fee: platformFee,
    total_amount: totalAmount,
    payment_method: paymentMethod,
    payment_status: paymentStatus,
    coupon_code: couponCode || null
  });

  // Step 9: Trigger notification (async via cloud function)
  triggerBookingNotification(booking.$id);

  return {
    success: true,
    data: {
      bookingId: booking.$id,
      status: 'confirmed',
      totalAmount,
      paymentStatus
    },
    message: 'Booking confirmed successfully.'
  };
}
```

### 4.3 Cancellation Policy

```javascript
/**
 * Determine cancellation eligibility and refund amount.
 */
function cancelBookingPolicy(booking) {
  const bookingTime = new Date(`${booking.selected_date}T${booking.selected_time_slot.replace('AM', ' AM').replace('PM', ' PM')}`).getTime();
  const now = Date.now();
  const hoursBeforeAppointment = (bookingTime - now) / (1000 * 60 * 60);

  // Free cancellation window: 2+ hours before appointment
  if (hoursBeforeAppointment >= 2) {
    return {
      eligibleForCancellation: true,
      refundPercentage: 100,
      reason: 'Within free cancellation window (2+ hours before appointment)'
    };
  }

  // Less than 2 hours: partial refund
  if (hoursBeforeAppointment >= 0) {
    return {
      eligibleForCancellation: true,
      refundPercentage: 50,
      reason: 'Partial refund: within 2 hours of appointment'
    };
  }

  // Appointment has passed
  return {
    eligibleForCancellation: false,
    refundPercentage: 0,
    reason: 'Appointment has already occurred'
  };
}
```

---

## 5. Security & Authorization Detail

### 5.1 Authentication Flow

```
┌──────────┐     ┌─────────────┐     ┌──────────────┐     ┌──────────┐
│ User     │────►│ Login Form  │────►│ POST /auth/   │────►│ Appwrite │
│ (Browser)│     │ (React)     │     │ login         │     │ Auth Svc │
└──────────┘     └─────────────┘     └──────────────┘     └────┬─────┘
                                                                │
                                                        ┌──────▼──────┐
                                                        │ Session Token│
                                                        │ (JWT/cookie) │
                                                        └──────┬──────┘
                                                               │
                                                      ┌───────▼────────┐
                                                      │ Attach to every │
                                                      │ API request     │
                                                      │ Header:         │
                                                      │ Authorization:  │
                                                      │ Bearer <token> │
                                                      └────────────────┘
```

### 5.2 Route-Level Guard (Pseudocode)

```typescript
function requireAuth(role?: 'customer' | 'partner' | 'admin') {
  return (targetLayout: string) => {
    const session = getSessionFromCookie();

    if (!session) {
      redirect('/login?redirect=' + currentPath);
      return;
    }

    if (role && session.role !== role && session.role !== 'admin') {
      redirect('/');  // Customers default to home on unauthorized access
      return;
    }

    // Role-based salon ownership check for partners
    if (role === 'partner') {
      const partnerSalon = getPartnerSalon(session.userId);
      if (!partnerSalon) {
        redirect('/dashboard');  // Default partner dashboard
        return;
      }
    }
  };
}
```

### 5.3 Data Access Matrix

| Resource | Customer | Partner (own salon) | Admin |
|----------|----------|-------------------|-------|
| Browse salons | ✓ | ✓ | ✓ |
| Book appointment | ✓ | ✗ | ✗ |
| View own bookings | ✓ | — | ✓ (all) |
| Manage partner services | ✗ | ✓ (own) | ✓ (all) |
| Manage partner staff | ✗ | ✓ (own) | ✓ (all) |
| Moderate salons | ✗ | ✗ | ✓ |
| Moderate users | ✗ | ✗ | ✓ |
| View analytics | ✗ | Own only | Platform-wide |

### 5.4 Input Validation Rules

| Field | Rule | Max Length | Sanitization |
|-------|------|-----------|-------------|
| email | RFC 5322 compliant | 255 chars | Trim, lowercase |
| password | Min 8 chars, ≥1 upper, ≥1 lower, ≥1 digit, ≥1 special | 128 chars | None (hashed) |
| name | Alphanumeric + spaces | 256 chars | Strip HTML tags |
| address | Free text | 512 chars | Strip HTML |
| phone | E.164 format `+1234567890` | 20 chars | Regex validate |
| rating | Integer 1–5 | — | ParseInt clamp |
| comment | Free text | 2048 chars | XSS escape |
| coupon code | Alphanumeric + hyphens | 64 chars | Case-insensitive lookup |

---

## 6. Error Handling Specification

### 6.1 Error Response Contract

All API errors follow this standard format:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Selected time slot is no longer available.",
    "details": [
      { "field": "timeSlot", "issue": "conflict" }
    ]
  },
  "requestId": "req_abc123xyz"
}
```

### 6.2 Error Code Registry

| HTTP Status | Error Code | User Message | Recovery Action |
|------------|-----------|-------------|-----------------|
| 400 | `VALIDATION_ERROR` | "Please check your input." | Show inline field errors |
| 401 | `UNAUTHORIZED` | "Session expired. Please log in again." | Redirect to /login |
| 403 | `FORBIDDEN` | "You don't have permission to access this resource." | Back to previous page |
| 404 | `NOT_FOUND` | "Resource not found." | Navigate to nearest valid page |
| 409 | `CONFLICT` | "This slot was just booked by someone else." | Refresh slots, reselect |
| 422 | `INVALID_COUPON` | "Invalid or expired coupon code." | Remove coupon field |
| 429 | `RATE_LIMITED` | "Too many requests. Please try again later." | Show toast with wait time |
| 500 | `INTERNAL_ERROR` | "Something went wrong. Please try again." | Retry button + error logging |
| 503 | `SERVICE_UNAVAILABLE` | "Service is temporarily unavailable." | Auto-retry after 30s |

### 6.3 Frontend Error Handling Strategy

```typescript
// TanStack Query error handling pattern
const createBookingMutation = useMutation({
  mutationFn: (data) => api.post('/bookings', data),
  onSuccess: (result) => {
    queryClient.invalidateQueries(['bookings']);
    showToast('success', 'Booking confirmed!');
    navigate('/booking/success');
  },
  onError: (error: ApiError) => {
    switch (error.code) {
      case 'INSUFFICIENT_BALANCE':
        showToast('warning', `Insufficient balance. Top up $${error.required - error.balance}`);
        break;
      case 'SLOT_CONFLICT':
        showToast('error', 'Slot no longer available. Please select a new time.');
        // Invalidate time slot cache
        queryClient.invalidateQueries(['time-slots', salonId, date]);
        setStep(1);  // Go back to step 1
        break;
      default:
        showToast('error', error.message);
    }
  },
});
```

### 6.4 Network Retry Strategy

| Scenario | Retry Count | Interval | Max Delay |
|----------|------------|----------|-----------|
| GET requests (query hooks) | 0 (as configured) | — | — |
| POST/PUT mutations | Configured by hook | Exponential backoff | 30s |
| WebSocket / real-time | 5 | Immediate + backoff | 60s |

---

## 7. Testing Strategy

### 7.1 Test Pyramid

```
         /\
        /  \      E2E Tests (Cypress/Playwright) — 3–5 critical paths
       /____\
      /      \    Integration Tests (Vitest + MSW) — API hooks mocking
     /________\
    /          \   Unit Tests (Vitest) — Utility functions, algorithms
   /____________\
```

### 7.2 Unit Test Specification

| Module | Tests to Write | Tool |
|--------|---------------|------|
| `cancelBookingPolicy()` | Past appointment → 0% refund; >2h before → 100%; <2h → 50% | Vitest |
| `calculateTimeSlotAvailability()` | No bookings → all available; Full capacity → none available; Partial overlap → correct remaining | Vitest |
| `cn()` utility | Merge conflicting Tailwind classes correctly | Vitest |
| `isRouteActive()` | Exact match returns true; prefix match returns true; non-match returns false | Vitest |

### 7.3 Hook Mocking Strategy (MSW)

```typescript
// Example: Mock for useCreateBooking during test
const handlers = [
  http.post('*/api/bookings', () => {
    return HttpResponse.json({
      success: true,
      data: { bookingId: 'bk_mock123', status: 'confirmed' }
    });
  })
];

// In test:
const server = setupServer(...handlers);
beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

// Render + query
render(<BookingFlow />);
await userEvent.click(screen.getByRole('button', { name: /pay & confirm/i }));
expect(await screen.findByText(/booking confirmed/i)).toBeInTheDocument();
```

### 7.4 E2E Test Paths (Playwright/Cypress)

| # | Scenario | Steps | Expected Result |
|---|----------|-------|-----------------|
| 1 | Happy Path: Book appointment | Home → Search salon → Select service → Pick date/time → Confirm payment → Success page | Booking created, success message shown |
| 2 | Cancel booking | My Bookings → Click booking → Cancel (within 2h window) → Confirm cancel | Status = cancelled, 100% refund |
| 3 | Wallet top-up | Wallet → Top up $50 → Enter card details → Submit | Balance increases by $50, transaction logged |
| 4 | Partner accepts booking | Dashboard Bookings → Click Accept on pending booking | Status = confirmed |
| 5 | Admin moderates salon | Admin Salons → Select pending salon → Approve | Salon status = active, visible to customers |

### 7.5 Component Test Specification (shadcn/ui)

| Component | Test Cases |
|-----------|-----------|
| Button | Renders with correct variant, size, disabled state; onClick fires |
| Dialog/Sheet | Opens/closes on trigger; backdrop click closes; focus trap works |
| Tabs | Switches panels correctly; active state styling |
| Dropdown Menu | Opens/closes; item hover states; keyboard navigation (Escape) |
| Table | Renders rows correctly; header sticky; sort indicators |
| Toast | Appears with correct type (success/error/warning); auto-dismiss after 5s |
| Calendar | Selects date; navigates months; disables past dates if configured |

---

## Appendix A: File Inventory (Codebase)

### Source Files by Module

| Module | Files | Lines of Code (approx.) |
|--------|-------|------------------------|
| Router & Entry | `App.tsx`, `main.tsx` | ~125 |
| Layouts | `CustomerLayout.tsx`, `DashboardLayout.tsx`, `AdminLayout.tsx` | ~350 |
| Customer Pages (12) | home, search, salon, book, booking-success, bookings, booking-detail, favorites, wallet, profile, settings, notifications | ~1,800 |
| Dashboard Pages (7) | home(rend), bookings(rend), services(rend), staff(stub), offers(stub), reviews(stub), settings(stub) | ~450 |
| Admin Pages (5) | home(rend), salons(stub), users(stub), bookings(stub), analytics(stub) | ~300 |
| API Client | `api-client.ts` | ~14 |
| UI Library | 50+ shadcn components in `ui/` | ~6,000+ |
| Hooks | `use-mobile.tsx`, `use-toast.ts` | ~60 |
| Utilities | `utils.ts` (cn) | ~10 |
| **Total** | **~85 files** | **~9,100 lines** |

### Build Configuration

| File | Purpose | Key Settings |
|------|---------|-------------|
| `vite.config.ts` | Dev server + production build | `--host 0.0.0.0`, React plugin, Tailwind Vite plugin |
| `tsconfig.json` | TypeScript compilation | Strict mode, path aliases (@/* → src/*) |
| `.env.example` | Environment template | Appwrite endpoint, project ID, API key, database ID |
| `components.json` | shadcn/ui config | Component library path, alias resolution |
