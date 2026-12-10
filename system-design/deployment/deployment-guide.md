# SalonPapa — Deployment Guide

---

## Table of Contents

1. [Prerequisites](#1-prerequisites)
2. [Appwrite Backend Setup](#2-appwrite-backend-setup)
3. [Frontend Deployment](#3-frontend-deployment)
4. [Environment Configuration](#4-environment-configuration)
5. [Deployment Checklist](#5-deployment-checklist)

---

## 1. Prerequisites

| Item | Requirement | Notes |
|------|------------|-------|
| Appwrite account | [appwrite.io](https://appwrite.io) — Cloud or Self-hosted v1.x+ | Free tier sufficient for MVP |
| Python 3.9+ | For auto-setup script | `python3 --version` |
| `appwrite` Python SDK | `pip install appwrite` | Used by auto_setup script |
| Git repository | Codebase with `salonpapa/` root | This repo |
| Domain (optional) | e.g., `app.salonpapa.com` | For production frontend |

---

## 2. Appwrite Backend Setup

### 2.1 Quick Start — Use Auto-Setup Script (Recommended)

See [`auto_setup_appwrite.py`](./auto_setup_appwrite.py) — it creates all 11 collections, attributes, indexes, security rules, and storage buckets automatically.

```bash
cd system-design/deployment/
python3 auto_setup_appwrite.py \
  --endpoint https://cloud.appwrite.io/v1 \
  --project your-project-id \
  --key your-admin-api-key
```

### 2.2 Manual Setup — Step by Step

#### Step 1: Create Project

1. Log in to [Appwrite Console](https://appwrite.io/console)
2. Click **Create Project**
3. Name: `salonpapa`
4. Save the **Project ID** and **Admin API Key** (you'll need them for `.env`)

#### Step 2: Create Database & Collection

```
Database ID:   salonpapa_db
Collection IDs: salons, services, staff, bookings, reviews, favorites, wallets, wallet_transactions, coupons, offers, notifications
```

To create via Appwrite Console:
1. Go to **Database** → **Create Database** → name `salonpapa_db`
2. For each collection above, click **Create Collection** in that database

#### Step 3: Add Attributes (Fields) Per Collection

Each collection needs specific attributes (fields). Here's a summary:

**Collection: salons**
| Attribute | Type | Size/Required | Default |
|-----------|------|--------------|---------|
| name | string | max 256, required | — |
| address | string | max 512, required | — |
| cover_image_url | string | optional | null |
| rating_avg | float | optional | 0.0 |
| review_count | integer | optional | 0 |
| categories | array<string> | required | [] |
| description | string | optional | null |
| hours_mon_fri | string | required | — |
| hours_sat | string | required | — |
| hours_sun | string | required | — |
| website_url | string | optional | null |
| phone | string | optional | null |
| status | string | required | "pending" |

**Collection: services**
| Attribute | Type | Size/Required | Default |
|-----------|------|--------------|---------|
| name | string | max 256, required | — |
| category | string | required | — |
| price | float | required | — |
| duration_minutes | integer | required | — |
| description | string | optional | null |
| status | string | required | "active" |

**Collection: staff**
| Attribute | Type | Size/Required | Default |
|-----------|------|--------------|---------|
| name | string | max 256, required | — |
| role | string | required | "stylist" |
| status | string | required | "available" |
| avatar_url | string | optional | null |

**Collection: bookings**
| Attribute | Type | Size/Required | Default |
|-----------|------|--------------|---------|
| user_id | string | required | — |
| salon_id | string | required | — |
| status | string | required | "pending" |
| selected_date | date | required | — |
| selected_time_slot | string | required | — |
| services | json | required | [] |
| staff_name | string | optional | null |
| subtotal | float | required | 0.0 |
| platform_fee | float | optional | 0.0 |
| total_amount | float | required | — |
| payment_method | string | required | — |
| payment_status | string | required | "pending" |
| coupon_code | string | optional | null |

**Collection: reviews**
| Attribute | Type | Size/Required | Default |
|-----------|------|--------------|---------|
| user_id | string | required | — |
| salon_id | string | required | — |
| booking_id | string | optional | null |
| rating | integer | required (1-5) | — |
| comment | string | optional | null |
| status | string | required | "visible" |

**Collection: favorites**
| Attribute | Type | Size/Required | Default |
|-----------|------|--------------|---------|
| user_id | string | required | — |
| salon_id | string | required | — |

**Collection: wallets**
| Attribute | Type | Size/Required | Default |
|-----------|------|--------------|---------|
| user_id | string (unique) | required | — |
| balance | float | optional | 0.0 |
| loyalty_points | integer | optional | 0 |

**Collection: wallet_transactions**
| Attribute | Type | Size/Required | Default |
|-----------|------|--------------|---------|
| wallet_id | string | required | — |
| user_id | string | required | — |
| description | string | max 256, required | — |
| amount | float | required | — |
| type | string | required | — |
| reference_id | string | optional | null |

**Collection: coupons**
| Attribute | Type | Size/Required | Default |
|-----------|------|--------------|---------|
| code | string (unique) | max 64, required | — |
| title | string | max 256, required | — |
| discount_type | string | required | — |
| discount_value | float | required | — |
| min_order_amount | float | optional | 0.0 |
| max_uses | integer | optional | null |
| current_uses | integer | optional | 0 |
| expires_at | datetime | optional | null |
| active | bool | optional | true |
| target_role | string | required | "customer" |

**Collection: offers**
| Attribute | Type | Size/Required | Default |
|-----------|------|--------------|---------|
| salon_id | string | optional | null |
| title | string | max 256, required | — |
| description | string | optional | null |
| coupon_code | string | optional | null |
| discount_type | string | required | — |
| discount_value | float | required | — |
| starts_at | datetime | required | — |
| ends_at | datetime | optional | null |
| active | bool | optional | true |
| created_by | string | required | — |

**Collection: notifications**
| Attribute | Type | Size/Required | Default |
|-----------|------|--------------|---------|
| user_id | string | required | — |
| title | string | max 256, required | — |
| body | string | max 1024, required | — |
| type | string | required | — |
| is_read | bool | optional | false |
| data | json | optional | null |

#### Step 4: Add Indexes (Per Collection)

**salons**: `owner_id`, `status`, `rating_avg`

**services**: `salon_id`, `status`, `category`

**staff**: `salon_id`, `role`, `status`

**bookings**: `user_id`, `salon_id`, `status`, `selected_date`, `payment_status`

**reviews**: `salon_id`, `rating`, `status`, `booking_id`

**favorites**: Unique index on `[user_id, salon_id]` (composite)

**wallets**: Unique index on `user_id`

**wallet_transactions**: `wallet_id`, `type`, `user_id`

**coupons**: Unique index on `code`; indexes on `active`, `expires_at`, `target_role`

**offers**: `salon_id`, `coupon_code`, `starts_at`, `ends_at`, `active`, `created_by`

**notifications**: `user_id`, `is_read`, `type`

#### Step 5: Create Storage Buckets

| Bucket ID | Name | File Type Limit (MB) | Allowed Extensions | Enable Encryption |
|-----------|------|---------------------|-------------------|------------------|
| salon-covers | Salon Cover Images | 5 | jpg, jpeg, png, webp, svg | Yes |
| salon-gallery | Salon Gallery Images | 5 | jpg, jpeg, png, webp | Yes |
| user-photos | User Profile Photos | 3 | jpg, jpeg, png, webp, svg | Yes |
| service-images | Service Media | 5 | jpg, jpeg, png, webp | Yes |

#### Step 6: Set Collection Security Rules

Go to each collection in Appwrite Console → **Security** tab → set permissions:

```
# Read permissions (publicly readable)
Collection: salons, services, reviews, coupons, offers
Permissions: ["read", "any"]

# Collection-level security for other collections:
Collections: bookings, favorites, wallets, wallet_transactions, notifications
Read:  ["role=admin", "userId=data.user_id"]
Write: ["role=admin"]

# Owner-based write:
Collections: salons (partial), services (partial), staff, offers
Write: ["role=admin", "userId=data.owner_id"]  or equivalent for each collection
```

### 2.3 Create Auth Configuration

In Appwrite Console → **Auth** → **Settings**:

| Setting | Value |
|---------|-------|
| Enable Email Password | Yes |
| Enable Phone OTP | Optional (recommended) |
| Session expiration | 7 days |
| Minimum password length | 8 characters |
| Confirm password | Enabled |

---

## 3. Frontend Deployment

### Option A: Vercel (Recommended for SPA)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from project root
cd /path/to/salonpapa
vercel --prod
```

**Vercel Settings:**
| Setting | Value |
|---------|-------|
| Framework Preset | Vite |
| Root Directory | `.` (project root) |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm ci` |

### Option B: Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy from project root
cd /path/to/salonpapa
netlify deploy --prod --dir=dist
```

**Netlify Settings:**
| Setting | Value |
|---------|-------|
| Build command | `npm run build` |
| Publish directory | `dist` |
| Base directory | project root |

### Option C: Cloudflare Pages

1. Connect GitHub repo to [Cloudflare Pages](https://pages.cloudflare.com)
2. Settings:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`

### Option D: Self-Hosted (Nginx + Docker)

```dockerfile
# Dockerfile (multi-stage)
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
```

```nginx
# nginx.conf
server {
    listen 80;
    server_name app.salonpapa.com;
    root /usr/share/nginx/html;
    index index.html;

    # SPA fallback to index.html
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets aggressively
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff2?)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

---

## 4. Environment Configuration

### 4.1 Frontend `.env` (Project Root)

Create `/path/to/salonpapa/.env` (or `.env.production`):

```env
# Appwrite Backend Configuration
APPWRITE_ENDPOINT=https://your-project-id.appwrite.cloud/v1
APPWRITE_PROJECT_ID=your-project-id-here
APPWRITE_API_KEY=your-admin-api-key
APPWRITE_DATABASE_ID=salonpapa_db
```

### 4.2 Deployment Environment Variables

| Platform | How to Set |
|----------|-----------|
| Vercel | Dashboard → Settings → Environment Variables |
| Netlify | Dashboard → Site Settings → Build & Deploy → Environment Variables |
| Cloudflare Pages | Dashboard → Settings → Environment Variables |
| Docker/Nginx | Export as shell variables before running container |

---

## 5. Deployment Checklist

### Pre-Deployment (Development)

- [ ] Run `npm run dev` locally — confirm no build errors
- [ ] Verify all stub hooks work with fallback data
- [ ] Run `python3 auto_setup_appwrite.py` to create backend
- [ ] Update `.env` with real Appwrite credentials
- [ ] Replace stub hooks in `api-client.ts` with real Appwrite calls

### Backend Verification

- [ ] All 11 collections created (auto-setup script confirmed)
- [ ] All attributes added per collection
- [ ] All indexes configured
- [ ] Storage buckets created (4 total)
- [ ] Security rules set on each collection
- [ ] Auth enabled with email/password
- [ ] Create a test admin user via Appwrite Console

### Frontend Verification

- [ ] `npm run build` — no errors, no warnings
- [ ] `npm run serve` (Vite preview) — app loads correctly
- [ ] All 24 pages render without console errors
- [ ] Routing works: try navigating to `/dashboard`, `/admin`, and deep links
- [ ] Layouts respond correctly at all breakpoints (mobile/tablet/desktop)
- [ ] Skeleton loading states visible during network throttling

### Production Deployment

- [ ] Frontend deployed to Vercel/Netlify/Cloudflare/Docker
- [ ] Environment variables set correctly on hosting platform
- [ ] Custom domain configured (DNS A/CNAME records)
- [ ] HTTPS enabled
- [ ] CORS configured in Appwrite Console (add your frontend domain)
- [ ] Test user registration flow end-to-end
- [ ] Test salon creation flow end-to-end
- [ ] Test booking flow end-to-end
- [ ] Monitor error logs in Appwrite Console
