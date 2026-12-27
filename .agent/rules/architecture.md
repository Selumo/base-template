---
trigger: always_on
---

# Architecture & Code Quality Rules

- Always respond to the user in **Korean**.
- Never import Next.js-specific modules (`next/*`) inside `packages/api`, `packages/shared`, or `packages/api-client`.
- Treat `apps/web/src/shared/ui/primitives/` as CLI-managed vendor UI (shadcn, Magic UI, Dice UI); build custom wrappers in `widgets/` or `features/` instead of heavily editing vendor primitives.
- Whenever adding a new environment variable, document it in root `.env.example`.
- Place all external automation (n8n / MCP) endpoints under `packages/api/src/routes/internal.ts` protected by `internalKeyMiddleware`.
- Always run `pnpm check` (`oxfmt`, `oxlint`, `steiger`, `tsgo`) and confirm 0 errors before finishing code changes.
