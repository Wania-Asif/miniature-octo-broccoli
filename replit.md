# PayOps Term — Payroll Intelligence Super-Dashboard

A unified full-stack payroll automation system that tracks worker application counts and automatically calculates earnings, rates, streaks, and payroll in real time.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080, served at /api)
- `pnpm --filter @workspace/payroll-dashboard run dev` — run the frontend (port 25323, served at /)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind CSS + Recharts + Framer Motion
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — Single source of truth for all API contracts
- `lib/db/src/schema/` — Drizzle table definitions (workers, application_snapshots, sync_logs)
- `artifacts/api-server/src/routes/` — Express route handlers by domain
- `artifacts/api-server/src/lib/payroll.ts` — Core payroll calculation engine
- `artifacts/payroll-dashboard/src/` — React frontend (pages, components)
- `lib/api-client-react/src/generated/` — Auto-generated React Query hooks

## Architecture decisions

- **OpenAPI-first**: All API contracts live in `openapi.yaml`; hooks and Zod schemas are code-generated from it.
- **Payroll engine in `lib/payroll.ts`**: All rate/streak/earnings logic is centralized server-side; frontend reads computed values only.
- **Progressive rate system**: `< 100 apps/day = $0.05`, streak day 1 = $0.06, day 2 = $0.07, day 3+ = $0.08. One missed day per week is forgiven without resetting streak.
- **Sync layer**: External dashboard sync attempts via fetch; gracefully falls back and recalculates local payroll if external is unavailable.
- **Auto-sync scheduled**: Every 3 hours via `setInterval` in the sync route module.

## Product

- **Dashboard**: Today's payout, applications count, active workers, missed targets, top performers leaderboard
- **Workers**: Full CRUD — add/edit/delete workers with live payroll state (streak, rate, daily/weekly/monthly earnings)
- **Applications**: Manual daily snapshot entry and editing per worker
- **Analytics**: Weekly performance bar charts, monthly payout line charts, all-time leaderboard
- **Sync Panel**: Manual sync trigger, auto-sync status, sync logs with error details

## Payroll Rate Rules — Rolling 7-Day Performance Window

Every worker has a rolling 7-day performance score that controls their pay rate dynamically.

| Rolling 7-day streak | Rate |
|---|---|
| 0 consecutive target days | $0.05/app |
| 1 consecutive target day | $0.06/app |
| 2 consecutive target days | $0.07/app |
| 3+ consecutive target days | $0.08/app |

**How the rolling window works:**
- The rate for any given day is computed from the 7 days immediately before it
- Streak = consecutive target-met days counted backward from most recent
- 1 missed day within any 7-day window is forgiven — streak continues unbroken
- A 2nd miss within the same 7-day window breaks the streak (rate drops)
- Workers naturally recover: a new 7-day window starts rolling each day

**Example:**
- Mon HIT, Tue HIT, Wed MISS (forgiven), Thu HIT, Fri HIT → streak = 4, rate = $0.08
- Mon HIT, Tue MISS, Wed MISS → 2nd miss breaks streak, rate drops to $0.05

## Gotchas

- After changing `openapi.yaml`, always run `pnpm --filter @workspace/api-spec run codegen` before editing routes or frontend.
- Payroll recalculation is triggered automatically on snapshot create/update/delete. Can also be triggered manually via `POST /api/payroll/recalculate`.
- The external dashboard sync (`https://job-apply-dashboard.vercel.app`) does not expose a public API — the sync endpoint falls back gracefully and recalculates local payroll.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
