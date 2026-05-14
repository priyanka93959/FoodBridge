# FoodBridge

FoodBridge is a food donation SaaS platform built with Next.js and Supabase.

## Setup

1. Copy `.env.example` to `.env.local`
2. Set your Supabase values:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
3. Install dependencies with pnpm:
   ```bash
   pnpm install
   ```
4. Run the app:
   ```bash
   pnpm dev
   ```

## Supabase schema

See `supabase/schema.sql` for the core tables and Row-Level Security policies.

## What was added

- Supabase client helper in `src/lib/supabase.ts`
- Auth and data access helpers in `src/lib/db.ts`
- Type definitions in `src/lib/types.ts`
- Backend integrations for signup, login, donation creation, donor donation list, and NGO food requests
- Supabase schema file at `supabase/schema.sql`
- Environment variable example at `.env.example`
