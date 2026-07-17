# Appwrite Integration Guide

SalonPapa is designed to work with [Appwrite](https://appwrite.io/) as its Backend-as-a-Service layer. Appwrite handles authentication, real-time events, file storage, and can replace or augment the Express API server.

---

## Overview

The current architecture uses an Express API server backed by PostgreSQL. When you connect Appwrite:

1. **Authentication** (Phase 1 — recommended first) — Replace mock user IDs with real Appwrite auth
2. **File Storage** (Phase 2) — Store salon photos and user avatars in Appwrite Storage
3. **Real-time** (Phase 3) — Live booking status updates via Appwrite Realtime
4. **Full BaaS** (Phase 4, Optional) — Move the entire data layer into Appwrite Collections

---

## Phase 1: Authentication Setup

### Step 1 — Create Appwrite Project

1. Go to [cloud.appwrite.io](https://cloud.appwrite.io) and create a new project
2. Add a **Web** platform with your domain (e.g., `your-repl.replit.app`)
3. Copy your **Project ID** and **Endpoint**

### Step 2 — Add Environment Variables

```bash
APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
APPWRITE_PROJECT_ID=your-project-id
APPWRITE_API_KEY=your-server-api-key   # For server-side ops only
```

In Replit: add these via the Secrets panel (do NOT hardcode them).

### Step 3 — Install Appwrite SDK

```bash
# Frontend (browser SDK)
pnpm --filter @workspace/salonpapa add appwrite

# Backend (server SDK, if using server-side Appwrite calls)
pnpm --filter @workspace/api-server add node-appwrite
```

### Step 4 — Create Appwrite Client (Frontend)

Create `artifacts/salonpapa/src/lib/appwrite.ts`:

```typescript
import { Client, Account, Databases, Storage, ID } from "appwrite";

export const client = new Client()
  .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT)
  .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID);

export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);
export { ID };
```

Add to `artifacts/salonpapa/.env` (and Replit Secrets for production):
```
VITE_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
VITE_APPWRITE_PROJECT_ID=your-project-id
```

### Step 5 — Authentication Flow

Replace the mock user in routes with real Appwrite session verification.

**Login with phone (OTP):**
```typescript
// Send OTP
await account.createPhoneToken(ID.unique(), "+919876543210");

// Verify OTP → creates session
const session = await account.updatePhoneSession(userId, otp);
```

**Get current user:**
```typescript
const user = await account.get();
```

**Auth context in React:**
```typescript
// src/contexts/AuthContext.tsx
import { createContext, useContext, useEffect, useState } from "react";
import { account } from "@/lib/appwrite";

const AuthContext = createContext<{ user: any; loading: boolean } | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    account.get().then(setUser).catch(() => setUser(null)).finally(() => setLoading(false));
  }, []);

  return <AuthContext.Provider value={{ user, loading }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext)!;
```

### Step 6 — Protect API Routes

In `artifacts/api-server/src/middlewares/appwrite-auth.ts`:

```typescript
import { Client, Users } from "node-appwrite";
import type { Request, Response, NextFunction } from "express";

const adminClient = new Client()
  .setEndpoint(process.env.APPWRITE_ENDPOINT!)
  .setProject(process.env.APPWRITE_PROJECT_ID!)
  .setKey(process.env.APPWRITE_API_KEY!);

const users = new Users(adminClient);

export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  const sessionToken = req.headers["x-appwrite-session"] as string;
  if (!sessionToken) { res.status(401).json({ error: "Unauthorized" }); return; }

  try {
    // Verify session with Appwrite
    const user = await users.getSession("current"); // adjust per Appwrite SDK
    (req as any).userId = user.$id;
    next();
  } catch {
    res.status(401).json({ error: "Invalid session" });
  }
}
```

---

## Phase 2: File Storage

Appwrite Storage is ideal for salon cover images, gallery photos, and user avatars.

### Step 1 — Create Buckets

In Appwrite Console, create buckets:
- `salon-covers` — Salon hero images
- `salon-gallery` — Salon gallery photos
- `user-avatars` — Customer profile photos

### Step 2 — Upload Files

```typescript
import { storage, ID } from "@/lib/appwrite";

async function uploadSalonImage(file: File): Promise<string> {
  const result = await storage.createFile(
    "salon-covers",   // bucket ID
    ID.unique(),
    file
  );
  return storage.getFilePreview("salon-covers", result.$id, 800, 600).href;
}
```

---

## Phase 3: Real-time Updates

Use Appwrite Realtime to push live booking status changes to customers and salon owners.

```typescript
import { client } from "@/lib/appwrite";

// Subscribe to booking updates
const unsubscribe = client.subscribe(
  `databases.salonpapa.collections.bookings.documents`,
  (response) => {
    if (response.events.includes("databases.*.collections.*.documents.*.update")) {
      // Invalidate React Query cache
      queryClient.invalidateQueries({ queryKey: getListMyBookingsQueryKey() });
    }
  }
);

// Cleanup
return () => unsubscribe();
```

---

## Phase 4: Full Appwrite Collections (Optional)

If you migrate the full data layer to Appwrite:

1. Create collections in Appwrite for each table (salons, services, staff, bookings, etc.)
2. Define attributes matching the current schema
3. Replace the Express API route handlers with direct Appwrite SDK calls from the frontend
4. Or keep the Express layer as an orchestration/business-logic layer that calls Appwrite

**Collection IDs to use:**
```
salons, services, staff, bookings, reviews, gallery, offers, favorites, notifications, walletTransactions
```

---

## Current Mock → Appwrite Migration Checklist

- [ ] Create Appwrite project
- [ ] Add environment variables to Replit Secrets
- [ ] Install `appwrite` and `node-appwrite` packages
- [ ] Create `src/lib/appwrite.ts` client
- [ ] Replace mock `MOCK_USER_ID = "user-001"` in API routes with `req.userId` from auth middleware
- [ ] Replace mock `MOCK_SALON_ID = "salon-001"` with salon linked to authenticated owner
- [ ] Implement phone OTP login flow in frontend
- [ ] Add `requireAuth` middleware to protected routes
- [ ] Set up Appwrite Storage buckets for photos
- [ ] (Optional) Migrate data layer to Appwrite Collections
