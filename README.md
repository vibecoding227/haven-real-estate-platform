# Haven

Haven is a premium fictional European real-estate platform built as a polished
portfolio project. It combines editorial property discovery with secure
customer accounts, private shortlists, viewing requests and preference
management.

- Live site: <https://haven-real-estate-platform.vercel.app>
- Repository: <https://github.com/vibecoding227/haven-real-estate-platform>

All listings, addresses, advisors and market statistics are fictional. The
public catalogue, agents and neighbourhood guides use local typed fixture data.
The agent dashboard remains a clearly labelled browser-local demonstration.

## Product highlights

- Editorial homepage and dedicated buy/rent landing pages
- Eighteen structured listings across six European cities
- URL-backed search, filters, sorting, pagination and map-style results
- Statically generated property, advisor and neighbourhood detail pages
- Gallery, comparison, mortgage estimate, floor plan and viewing flows
- Email/password registration, sign-in/out and password recovery with Supabase
- Cookie-backed authenticated sessions and protected customer account routes
- PostgreSQL-backed profiles, saved properties, viewing requests and
  notification preferences
- Row Level Security policies that restrict every customer row to its owner
- Accessible validation, loading, success, error and empty states
- Vitest logic/security-contract tests and focused Playwright browser flows

## Technology

- Next.js 16 App Router, React 19 and strict TypeScript
- Tailwind CSS 4 with selected shadcn/ui and Radix primitives
- Supabase Auth, PostgreSQL, `@supabase/ssr` and Row Level Security
- React Hook Form and Zod
- Local typed fixture data plus browser-local comparison/recent history
- Vitest, Testing Library and Playwright
- ESLint and Prettier

Node 24 and pnpm are used locally and on Vercel.

## Local setup

Install dependencies:

```bash
pnpm install
```

Copy the placeholder environment file:

```bash
cp .env.example .env.local
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Set only these browser-safe values in `.env.local`:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key_here
```

Never commit `.env.local`, a database password, a service-role key, access
tokens or private credentials. The application does not need a service-role
key.

Start the app:

```bash
pnpm dev
```

Open <http://localhost:3000>.

Without Supabase environment values, public discovery and the local portfolio
demonstrations still run, while customer authentication clearly reports that
configuration is pending.

## Database migration

The complete idempotent project migration is:

```text
supabase/migrations/202607240001_haven_customer_accounts.sql
```

It creates:

- `profiles`
- `saved_properties`
- `viewing_requests`
- ownership and query indexes
- `updated_at` trigger handling
- automatic profile creation for new and existing auth users
- table privileges and Row Level Security policies

### Option A: Supabase SQL Editor

For a one-project portfolio setup, open **Supabase Dashboard → SQL Editor**,
paste the migration, review it, and run it once. This does not require placing
the database password or service-role key in the application.

### Option B: Supabase CLI

If the Supabase CLI is already authenticated and linked:

```bash
supabase link --project-ref your-project-ref
supabase db push
```

The CLI may request the project database password for the database connection.
Do not commit it or paste it into issue trackers, source files or chat.

## Supabase Auth dashboard

In **Authentication → URL Configuration** configure:

- Site URL: `https://haven-real-estate-platform.vercel.app`
- Redirect URL: `https://haven-real-estate-platform.vercel.app/auth/confirm`
- Local redirect URL: `http://localhost:3000/auth/confirm`

Password-recovery emails return through `/auth/confirm`, where Haven exchanges
the short-lived PKCE code before safely continuing to `/update-password`.

Add a narrowly scoped Vercel preview wildcard only if preview-deployment email
flows need to be tested.

In **Authentication → Providers → Email**, keep email/password authentication
enabled. Decide whether email confirmation is required for the intended demo.
When enabled, new users receive a confirmation link and the registration UI
waits for confirmation before sign-in.

## Vercel environment variables

Create these variables in the Vercel project for Production and Preview:

```text
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
```

Use the project URL and publishable key from **Supabase Dashboard → Project
Settings → API**. Redeploy after adding them. Do not add the database password
or service-role key to Vercel for this application.

## Commands

```bash
pnpm dev          # local development with Turbopack
pnpm build        # production build
pnpm start        # serve a production build
pnpm lint         # ESLint
pnpm typecheck    # strict TypeScript check
pnpm format       # format source files
pnpm format:check # verify formatting
pnpm test         # Vitest unit tests
pnpm test:e2e     # Playwright smoke flows (against port 3100)
pnpm check        # lint, types, unit tests and production build
```

Install Chromium once before the first end-to-end run:

```bash
pnpm exec playwright install chromium
```

## Architecture

- `src/app` contains the App Router pages, auth callback and server actions.
- `src/proxy.ts` refreshes Supabase auth cookies and performs an early account
  redirect.
- `src/lib/supabase` contains lazy browser/server clients, configuration and
  generated-style database types.
- `src/lib/customer-data.ts` revalidates identity inside protected Server
  Components before reading private data.
- `src/app/account/actions.ts` revalidates identity for mutations.
- `src/data/fixtures.ts` remains the local public property catalogue.
- `src/components/demo-provider.tsx` retains comparison, recent history and
  agent-demo state in `localStorage`.
- `src/components/customer-provider.tsx` synchronizes authenticated saved homes
  while preserving the no-environment demo fallback.

The proxy is not the sole authorization boundary. Protected layouts, server
actions and PostgreSQL RLS each verify ownership independently.

## Images and attribution

Property photography lives under `public/images/properties` for stable delivery
through `next/image`. Source identifiers and licensing context are recorded in
[`public/images/ATTRIBUTION.md`](public/images/ATTRIBUTION.md). The photographs
illustrate the interface only and do not depict the fictional addresses.
