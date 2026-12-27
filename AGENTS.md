# Project Agent Instructions (AGENTS.md)

- **Response Language:** Always respond to the user in **Korean**.
- **Scope:** `pnpm workspace` monorepo base template for rapid multi-service product development.

## Stack & Package Boundaries
- **Package Manager:** `pnpm` workspace
- **Web (`apps/web`):** Next.js 15 (App Router), Tailwind CSS v4, FSD (`views / widgets / features / entities / shared`), Storybook
- **Mobile (`apps/mobile`):** Expo (NativeWind + React Native Reusables `@rnr`) expansion slot
- **API (`packages/api`):** Hono, Better Auth (Google OAuth only), `/api/health`, `/api/internal/*` (n8n / MCP)
- **API Client (`packages/api-client`):** Shared Hono RPC (`hc<AppType>`) factory for Web & Expo
- **DB (`packages/db`):** Drizzle ORM + `@libsql/client` (auto-switches between local `file:./local.db` and production Turso)
- **Shared (`packages/shared`):** Pure TypeScript (Zod schemas, 42 `tweakcn` color presets, 8 font presets — zero DOM/Next/Node dependencies)

## Core Architecture Rules
1. **Keep Hono Decoupled:** Never import Next.js-specific APIs (`next/headers`, `next/cache`, etc.) inside `packages/api`. It must remain extractable into a standalone `apps/api` service with zero business-logic changes.
2. **RSC Data Access:** Never HTTP-fetch own `/api/*` endpoints from Next.js Server Components; call `packages/db` or service functions directly.
3. **Strict FSD Layers:** Enforce unidirectional imports (`shared -> entities -> features -> widgets -> views`) via `pnpm lint:fsd` (`steiger`). Keep `src/app/` strictly for routing, layouts, metadata, and the Hono route adapter.
4. **Storybook-First UI:** Verify new UI components and blocks in `pnpm storybook` across color presets (42), font presets (8), and Light/Dark modes before wiring pages.
5. **Optional Sub-Tools:** Keep GlitchTip, Umami, Metabase, and Chatwoot env-gated so they stay inactive when env vars are unset.
6. **Documentation & Planning:** Follow `docs/planning/` templates for new features and update `docs/` when architecture or stack changes.

## Required Verification Commands (Run Before Completion)
```bash
pnpm format       # Auto-format with oxfmt
pnpm check        # oxfmt --check + oxlint + steiger (FSD) + tsgo typecheck
pnpm audit        # Package security audit (--audit-level=high)
```
