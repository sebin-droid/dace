# Street Vendor Management Platform

A production-ready Next.js foundation for municipal street vendor registration, licensing, market operations, map-based discovery, utility management, reviews, notifications, and analytics.

## Stack

- Next.js App Router, TypeScript, Tailwind CSS
- PostgreSQL with Prisma ORM
- Auth.js credential authentication with JWT sessions
- Recharts dashboards
- OpenStreetMap-ready map architecture
- API routes and server actions

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env
```

3. Start PostgreSQL and update `DATABASE_URL`.

4. Generate and migrate Prisma:

```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

5. Run the app:

```bash
npm run dev
```

## Architecture

- `app/` contains pages, server actions, and API routes.
- `components/` contains reusable UI, cards, charts, vendor cards, and map panels.
- `lib/` contains Prisma, validation, shared constants, authorization, and utilities.
- `prisma/schema.prisma` models users, vendors, licenses, applications, markets, stalls, coordinates, utilities, reviews, documents, notifications, support tickets, and audit logs.

## External Services

Set credentials in `.env` for Cloudinary or S3 storage, SMS, email delivery, and Google Maps if you choose Google Maps instead of OpenStreetMap.
