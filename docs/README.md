# SalonPapa Documentation

**Book Beauty. Feel Better.**

SalonPapa is a premium multi-salon booking marketplace — think Uber for salons. Customers discover nearby salons, book appointments in seconds, and manage their beauty journey in one app.

---

## Table of Contents

1. [Architecture Overview](./architecture.md)
2. [API Reference](./api.md)
3. [Database Schema](./database.md)
4. [Appwrite Integration Guide](./appwrite-integration.md)
5. [Deployment Guide](./deployment.md)
6. [Frontend Guide](./frontend.md)
7. [Admin Guide](./admin-guide.md)

---

## Quick Start

```bash
# Install dependencies
pnpm install

# Push database schema
pnpm --filter @workspace/db run push

# Seed sample data
pnpm --filter @workspace/api-server run seed

# Run API server
pnpm --filter @workspace/api-server run dev

# Run frontend
pnpm --filter @workspace/salonpapa run dev

# Regenerate API types after spec changes
pnpm --filter @workspace/api-spec run codegen
```

---

## Three Portals

| Portal | Path | Audience |
|--------|------|----------|
| Customer App | `/` | End customers discovering & booking |
| Salon Dashboard | `/dashboard/*` | Salon owners managing their business |
| Super Admin | `/admin/*` | Platform administrators |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite + TypeScript |
| Routing | Wouter |
| State / Data | TanStack Query v5 |
| API Hooks | Orval (generated from OpenAPI spec) |
| Styling | Tailwind CSS v4 + shadcn/ui |
| Animations | Framer Motion |
| Charts | Recharts |
| Backend | Express 5 + Node.js 24 |
| Database | PostgreSQL + Drizzle ORM |
| Validation | Zod v4 |
| Future BaaS | Appwrite (see Appwrite Integration Guide) |

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `PORT` | Yes | Server/dev port (set by Replit) |
| `BASE_PATH` | Yes | URL prefix (set by Replit) |
| `SESSION_SECRET` | Yes | Session signing secret |
| `APPWRITE_ENDPOINT` | Future | Appwrite API endpoint |
| `APPWRITE_PROJECT_ID` | Future | Appwrite project ID |
| `APPWRITE_API_KEY` | Future | Appwrite server API key |
