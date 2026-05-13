# SceptreSpan

A governed AI command bridge for edge, robotics, and security operations. Human intent flows through an AI/mock parser, a six-check governance gate, a virtual device simulator, and a full audit trail — with hardware execution permanently disabled.

## Product Identity

- **Name**: SceptreSpan
- **Subtitle**: Governed AI Bridge for Edge, Robotics & Security Operations
- **Tagline**: A governed bridge between human intent, AI reasoning, and machine action.
- **Thesis**: SceptreSpan prevents direct AI-to-hardware execution by routing every operator command through parsing, governance, simulation, and audit before any real-world action is considered.

## Run & Operate

```bash
pnpm install                                        # install all deps
pnpm --filter @workspace/api-server run dev        # run API server
pnpm --filter @workspace/sceptrespan run dev       # run frontend
pnpm run typecheck                                  # full typecheck
pnpm --filter @workspace/api-spec run codegen      # regen API client + Zod from openapi.yaml
```

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 19 + Vite + Tailwind CSS v4 + shadcn/ui + Framer Motion (artifacts/sceptrespan)
- API: Express 5 + cookie-parser (artifacts/api-server)
- AI parser: Google Gemini 1.5 Flash (optional — falls back to deterministic mock)
- Session: Server-side in-memory Map, httpOnly cookie `ss_sid`, 24h TTL
- API contract: OpenAPI 3.1 (lib/api-spec/openapi.yaml) → Orval codegen → React Query hooks + Zod schemas
- Build: esbuild (server ESM bundle)

## Where Things Live

- `lib/api-spec/openapi.yaml` — single source of truth for all API contracts
- `lib/api-client-react/src/generated/` — generated React Query hooks (DO NOT EDIT)
- `lib/api-zod/src/generated/` — generated Zod schemas (DO NOT EDIT)
- `artifacts/api-server/src/lib/sessionStore.ts` — in-memory session store (SimulatorState, AuditEvent[], metrics)
- `artifacts/api-server/src/routes/parseCommand.ts` — full governance pipeline (parse → govern → simulate → audit)
- `artifacts/api-server/src/routes/session.ts` — GET/DELETE /api/session, GET /api/audit
- `artifacts/api-server/src/routes/health.ts` — GET /api/healthz
- `artifacts/sceptrespan/src/pages/home.tsx` — main dashboard (all UI in one file)

## Safety Doctrine

- Hardware execution is PERMANENTLY DISABLED in this MVP
- Hardware mode is always `disabled` — never change this
- All commands simulate only — no real actuators are connected
- AI output is untrusted until validated by the governance gate
- Dangerous keywords are blocked before Gemini is called
- Simulator state MUST NOT update for blocked or review decisions
- Safety disclaimers must remain visible in the UI at all times
- This is a research prototype — not certified for industrial control

## Do Not Build

- Real hardware execution or live IoT connections
- Authentication or payment systems
- Blockchain or distributed ledger
- Global shared mutable state across sessions
- Public endpoints that expose other sessions' data
- Frontend exposure of API keys or secrets
- False claims of industrial certification or real production use
- Rename away from SceptreSpan

## Governance Articles (Six Required)

1. Identity — operator session context
2. Authority — command within authorized scope
3. Time — logical timestamp validity
4. Results — deterministic and bounded outcome
5. Errors — serializable failure paths
6. Boundaries — virtual trust boundary compliance

**Decision rules:**
- Any `fail` → `blocked` (simulator does NOT update)
- Any `warning` → `requires-human-review` (simulator does NOT update)
- All `pass` → `approved-for-simulation` (simulator updates)

## Parser Rules

- Check `GEMINI_API_KEY` then `GOOGLE_API_KEY`
- If key found and `forceMode !== "mock"`: use Gemini 1.5 Flash
- If Gemini fails/times out/invalid JSON: use mock parser + emit `PARSER_FALLBACK_USED` audit event
- If no key: use mock parser + note in response
- Mock parser covers all 8+ demo commands deterministically
- Always validate AI output shape before use — never trust raw model output

## Session Model

- Cookie name: `ss_sid` (httpOnly, sameSite=Lax, 24h, secure in production)
- Store: `Map<sessionId, SessionData>` in `sessionStore.ts`
- Max 250 audit events per session
- `DELETE /api/session` clears ONLY the caller's session
- Session data is lost on server restart (acceptable for MVP)

## API Routes

```
GET    /api/healthz          → full system status
GET    /api/status           → parserMode + persistenceMode
GET    /api/session          → get/create session → {session, simulatorState}
DELETE /api/session          → clear current session
GET    /api/audit            → audit events for current session
POST   /api/parse-command    → {text, forceMode?} → full pipeline result
```

## Design System

- Background: dark graphite/navy (`224 40% 4%`)
- Primary: cobalt (`215 90% 55%`)
- Accent: teal (`180 80% 40%`)
- Font mono: JetBrains Mono
- Font sans: Inter
- Borders: thin, glass-like panels
- No neon overload, no cartoon robotics
- Mobile-friendly responsive grid
- Framer Motion for simulator state animations

## Validation

```bash
pnpm run typecheck   # must be zero errors
```

## Dangerous Patterns (blocked before parse)

bypass, disable safety, override, full power, immediate motor activation, unlock, open secure, disable alarm, real hardware, erase all, delete all, emergency override
