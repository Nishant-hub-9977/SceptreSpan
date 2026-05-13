# SceptreSpan

A governed AI command bridge for edge, robotics, and security operations. Human intent flows through an AI/mock parser, a six-check governance gate, a virtual device simulator, and a full audit trail — with hardware execution permanently disabled.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server
- `pnpm --filter @workspace/sceptrespan run dev` — run the frontend
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 19 + Vite + Tailwind CSS (artifacts/sceptrespan)
- API: Express 5 (artifacts/api-server)
- AI parser: Google Gemini 1.5 Flash (optional, falls back to mock parser)
- Validation: Zod (zod/v4), drizzle-zod
- API codegen: Orval (from OpenAPI spec)
- Persistence: localStorage (audit trail)
- Build: esbuild (CJS bundle for server)

## Where things live

- `lib/api-spec/openapi.yaml` — single source of truth for API contracts
- `lib/api-client-react/src/generated/` — generated React Query hooks (do not edit)
- `lib/api-zod/src/generated/` — generated Zod schemas (do not edit)
- `artifacts/api-server/src/routes/parseCommand.ts` — governance pipeline logic
- `artifacts/sceptrespan/src/pages/home.tsx` — main dashboard page
- `artifacts/sceptrespan/src/index.css` — theme tokens (dark graphite/navy/cobalt)

## Architecture decisions

- No database for MVP — audit trail stored in localStorage under key `sceptrespan_audit`
- OpenAPI-first: all contracts in openapi.yaml, codegen produces typed hooks and Zod schemas
- Dual parser mode: Gemini (if GEMINI_API_KEY set) falls back to deterministic mock parser automatically
- No auth, no payments, no WebSockets — hackathon MVP scope
- Hardware execution permanently disabled in governance gate; dangerous patterns blocked before Gemini is even called

## Product

SceptreSpan demonstrates that AI-generated commands must never directly touch hardware. The governance pipeline enforces six sequential checks: Identity, Authority, Logical Time, Deterministic Result, Serializable Errors, and Trust Boundaries. Any failure blocks execution with a full audit record.

## User preferences

- No emojis in UI
- Premium dark enterprise aesthetic: graphite/navy background, ivory text, cobalt/teal accents, subtle gold highlights
- Hackathon MVP — keep it lean, no over-engineering

## Gotchas

- Always run `pnpm --filter @workspace/api-spec run codegen` after changing openapi.yaml
- The `DATABASE_URL` env var is listed in the default replit.md but is NOT required for this MVP (no database used)
- GEMINI_API_KEY is optional — the mock parser activates automatically if absent
- Dangerous command patterns are blocked before the AI parser runs (in the Express route handler)

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
- README.md — full project overview, setup, and architecture diagram
- HACKATHON_SUBMISSION.md — demo flow, governance model rationale, and submission notes
