# Haven

Haven is a premium fictional European real-estate search platform built as a
portfolio project. It demonstrates responsive product design, URL-backed
property discovery, rich detail pages, browser-persisted collections, realistic
forms, and compact customer and agent application areas.

All listings, addresses, advisors, enquiries, market statistics, and account
data are fictional. Actions labelled as demonstrations stay in the current
browser and are not sent to a backend.

## Product highlights

- Editorial homepage and dedicated buy/rent landing pages
- Eighteen structured sale and rental listings across six European cities
- Advanced search, URL parameters, active filters, sorting and load-more
- List and synchronized interactive map-style results
- Statically generated property, advisor and neighbourhood detail pages
- Gallery/lightbox, mortgage estimate, floor plan and viewing request flows
- Saved homes and three-property comparison persisted in `localStorage`
- Customer account and agent dashboard demonstrations
- Accessible form validation with React Hook Form and Zod
- Metadata, Open Graph, sitemap, robots, loading/error/empty states and 404
- Vitest logic coverage and focused Playwright browser flows

## Technology

- Next.js 16 App Router, React 19 and strict TypeScript
- Tailwind CSS 4 with selected shadcn/ui and Radix primitives
- React Hook Form and Zod
- Local typed fixture data and versioned browser persistence
- Vitest, Testing Library and Playwright
- ESLint and Prettier

Node 24 and pnpm are used for local and Vercel-compatible builds.

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

On Windows systems where PowerShell blocks package-manager `.ps1` shims, use
`pnpm.cmd` or run commands from Command Prompt. The Codex runtime used for this
project exposes a working pnpm executable directly.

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

Install the Playwright browser once before the first end-to-end run:

```bash
pnpm exec playwright install chromium
```

Run the smoke suite against the production artifact:

```bash
pnpm build
pnpm start --port 3100
```

In a second terminal:

```bash
pnpm test:e2e
```

Keeping the production server lifecycle separate avoids Windows child-process
cleanup issues and makes the browser results match the deployable artifact.

## Architecture

- `src/app` contains public and demonstration routes.
- `src/data/fixtures.ts` is the local data provider.
- `src/domain/types.ts` defines shared property, advisor and neighbourhood
  contracts.
- `src/lib/property-search.ts` owns URL parsing, filtering and sorting.
- `src/components/demo-provider.tsx` owns the versioned `haven:demo:v1`
  persistence namespace.
- Shared components keep browser-only state at the interactive edge while route
  content remains server-rendered or statically generated.

The fixture module can later be replaced by repository-backed database queries.
Real authentication, uploads and form delivery would require server-side
authorization and storage; the present browser store must not be treated as a
security boundary.

## Search parameters

The `/properties` route supports `intent`, `location`, `minPrice`, `maxPrice`,
`bedrooms`, `bathrooms`, `propertyType`, `minArea`, `furnished`, `amenities`,
and `sort`. Search URLs can be shared and survive reloads.

## Images and attribution

Property photography is stored locally under `public/images/properties` for
stable optimized delivery through `next/image`. Source identifiers and licensing
context are recorded in
[`public/images/ATTRIBUTION.md`](public/images/ATTRIBUTION.md). The photographs
illustrate the interface only and do not depict the fictional addresses.

## Deployment

Haven is designed for zero-configuration deployment on Vercel:

1. Import the repository.
2. Select Node.js `24.x`.
3. Keep the default Next.js build command and output settings.
4. Deploy; no environment variables or external services are required.

Before using this concept for a real property service, add production
authentication, a database, compliant lead handling, image storage, audit logs,
legal review, verified listing data, and regulated financial content.
