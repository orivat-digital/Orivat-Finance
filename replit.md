# Orivat Finance

Orivat Finance is an editorial landing experience for an autonomous treasury operating system that helps internet-native organizations govern, grow, and deploy capital through policy-driven AI agents.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm --filter @workspace/orivat-finance run dev` — run the Orivat Finance web experience
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/orivat-finance/src/App.tsx` — page composition and client-side interactions
- `artifacts/orivat-finance/src/index.css` — Orivat visual system, responsive rules, and motion
- `artifacts/orivat-finance/public/` — static public assets
- `README.md` — product overview and local run instructions

## Architecture decisions

- The Orivat Finance experience is presentation-first and intentionally has no database dependency.
- The frontend uses local state for waitlist validation, mobile navigation, agent accordions, and access-request feedback.
- The visual language extends the live Orivat identity with botanical green, parchment, coral signal colors, grid textures, and editorial typography.

## Product

The site presents Orivat's treasury operating layer, multi-agent governance model, supported networks, execution stack, access tiers, and early-access waitlist.

## User preferences

Keep Orivat work professional, premium, responsive, and aligned with the existing `orivat.digital` product language.

## Gotchas

- The web artifact workflow supplies `PORT` and `BASE_PATH`; use the managed workflow or provide both values when running a production build manually.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
