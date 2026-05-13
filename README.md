# SceptreSpan

**Governed AI Bridge for Edge, Robotics & Security Operations**

SceptreSpan is a simulator-first command bridge that enforces multi-layer AI governance before any virtual or physical device can be actuated. Human intent flows through an AI/mock parser, a six-check governance gate, a virtual device simulator, and a full audit trail — with hardware execution permanently disabled in the MVP.

---

## Quick Start

```bash
# Install dependencies
pnpm install

# Run the API server (port assigned by Replit)
pnpm --filter @workspace/api-server run dev

# Run the frontend (port assigned by Replit)
pnpm --filter @workspace/sceptrespan run dev

# Run both (via Replit workflows — just use the Run button)
```

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `GEMINI_API_KEY` | Optional | Google Gemini API key. If set, commands are parsed by Gemini 1.5 Flash. If absent, the deterministic mock parser is used. |
| `PORT` | Auto (Replit) | Port for each service. Set automatically by the Replit runtime. |
| `BASE_PATH` | Auto (Replit) | URL prefix for the frontend. Set automatically by the Replit runtime. |

**Setting secrets:** In Replit, open the Secrets panel (lock icon) and add `GEMINI_API_KEY`. Do not hardcode API keys.

---

## Stack

| Layer | Technology |
|---|---|
| Frontend | React 19 + Vite + TypeScript + Tailwind CSS |
| Backend | Express 5 + TypeScript + esbuild |
| API Contract | OpenAPI 3.1 + Orval codegen |
| AI Parser | Google Gemini 1.5 Flash (optional) |
| Mock Parser | Deterministic keyword-matching fallback |
| Persistence | localStorage (audit trail) |
| Monorepo | pnpm workspaces |

---

## Architecture

```
Human Intent
    ↓
Natural Language Input (Command Console)
    ↓
POST /api/parse-command
    ↓
AI/Mock Parser → Structured Command JSON
    ↓
Governance Gate (6 checks)
  ├── Identity
  ├── Authority
  ├── Logical Time
  ├── Deterministic Result
  ├── Serializable Errors
  └── Trust Boundaries
    ↓
Virtual Device Simulator (6 devices)
    ↓
Audit Trail (localStorage)
    ↓
[Hardware Adapter — DISABLED in MVP]
```

---

## Project Structure

```
artifacts/
  api-server/          Express API server
    src/routes/
      health.ts        GET /api/healthz
      parseCommand.ts  POST /api/parse-command
  sceptrespan/         React + Vite frontend
    src/
      pages/           Page components
      components/      UI components

lib/
  api-spec/
    openapi.yaml       Single source of truth for API contracts
  api-client-react/    Generated React Query hooks (from codegen)
  api-zod/             Generated Zod schemas (from codegen)
  db/                  Drizzle ORM setup (not used in MVP)
```

---

## Development Commands

```bash
# Regenerate API hooks + Zod schemas from OpenAPI spec
pnpm --filter @workspace/api-spec run codegen

# Type-check everything
pnpm run typecheck

# Build all packages
pnpm run build
```

---

## Safety Constraints

- Hardware execution is **permanently disabled** in the MVP
- No global shared server state
- No hardcoded API keys — use Replit Secrets
- Dangerous commands (bypass safety, real hardware, full power) are **blocked at the governance gate**
- AI output is untrusted until all six governance checks pass
- No fake claims about industrial or safety certification

---

## License

MIT
