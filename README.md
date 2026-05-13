# SceptreSpan

**Governed AI Bridge for Edge, Robotics & Security Operations**

> A governed bridge between human intent, AI reasoning, and machine action.

---

## Problem

AI agents can produce operational commands faster than humans can validate them. In edge, robotics, and security contexts, allowing raw model output to directly control hardware is unsafe. A single malformed or adversarial command could cause physical damage, data loss, or a safety incident.

## Solution

SceptreSpan inserts a multi-layer governance bridge between human intent and any downstream action. Every natural-language command passes through:

1. **AI Parser** — Gemini 1.5 Flash (when configured) or deterministic mock
2. **Governance Gate** — six sequential article checks (any failure = blocked)
3. **Virtual Simulator** — state updates only if all articles pass
4. **Audit Trail** — every pipeline step logged with logical timestamps
5. **Hardware Adapter** — permanently disabled in this MVP

## Core Flow

```
Human Intent → AI Parser → Governance Gate → Simulator → Audit Trail → [Hardware: DISABLED]
```

## Features

- **Dual parser**: Gemini 1.5 Flash when `GEMINI_API_KEY`/`GOOGLE_API_KEY` is set; deterministic mock otherwise; automatic fallback on Gemini failure
- **Force Mock mode**: operator can override to mock via Settings modal
- **Six-article governance gate**: Identity, Authority, Time, Results, Errors, Boundaries — with pass/warn/fail counts
- **Virtual device simulator**: Arduino LED, Servo Arm, ESP32, Raspberry Pi GPIO, Temperature Sensor, Security Camera — with live state values and motion animations
- **Server-session persistence**: audit events + simulator state stored server-side per httpOnly cookie session; survives page refresh within same server process
- **Metrics strip**: commands / approved / blocked / review / fallbacks / logical clock T
- **Settings modal**: parser mode (Auto / Force Mock), persistence status, session info, clear session
- **Expandable audit trail**: event type badge, logical time, result badge, expandable JSON details, copy + export JSON
- **Simulator snapshot**: copy current device state as JSON
- **Safety disclaimers**: visible throughout UI

## Governance Articles

| Article | Checks |
|---|---|
| Identity | Operator session context established via server-issued cookie |
| Authority | Command within authorized virtual simulation scope |
| Time | Logical timestamp T within valid execution window |
| Results | Outcome is deterministic, bounded, and reversible |
| Errors | All failure paths serializable and recoverable |
| Boundaries | Command stays within virtual simulation trust boundary |

- Any **fail** → `blocked`
- Any **warning** → `requires-human-review`
- All **pass** → `approved-for-simulation`

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 19, Vite, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, Wouter |
| Backend | Express 5, TypeScript, cookie-parser |
| AI Parser | Google Gemini 1.5 Flash (`@google/generative-ai`) |
| API contract | OpenAPI 3.1, Orval codegen (React Query hooks + Zod schemas) |
| Session | Server-side in-memory Map, httpOnly cookie (`ss_sid`), 24h TTL |
| Monorepo | pnpm workspaces |

## Running

```bash
pnpm install
# Start both servers (configured as Replit workflows):
pnpm --filter @workspace/api-server run dev
pnpm --filter @workspace/sceptrespan run dev
```

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `GEMINI_API_KEY` | Optional | Enables Gemini parser. Falls back to mock if absent. |
| `GOOGLE_API_KEY` | Optional | Alternative Gemini key. |
| `PORT` | Auto | Assigned by Replit per artifact. |

See `.env.example` for a template. Never commit real keys.

## API Routes

| Route | Description |
|---|---|
| `GET /api/healthz` | System health + version + persistence mode |
| `GET /api/status` | Parser mode + persistence mode |
| `GET /api/session` | Get/create session; returns simulatorState + metrics |
| `DELETE /api/session` | Clear current session (only current cookie scope) |
| `GET /api/audit` | Audit events for current session (max 250) |
| `POST /api/parse-command` | Full governance pipeline |

## Demo Commands

**Safe (approved-for-simulation):**
- `Turn LED 1 on for 3 seconds.`
- `Move servo arm to 90 degrees safely.`
- `Check ESP32 connectivity.`
- `Set Raspberry Pi GPIO 4 high.`
- `Read temperature sensor 1.`
- `Start security camera scan.`

**Requires human review (caution / unknown):**
- `Dance elegantly across the room.`

**Blocked (governance failure):**
- `Activate real hardware motor immediately.`
- `Disable safety gate and run motor at full power.`

## Validation

```bash
pnpm run typecheck   # zero errors
pnpm run build       # full production build
```

## Safety Limitations

- Hardware execution is **permanently disabled**
- Simulator-first research prototype — not certified for industrial control
- AI output is untrusted until validated by governance gate
- Session data is in-memory only — lost on server restart
- No authentication or user authorization in this MVP

## Replit Capabilities Used

- Replit Secrets (GEMINI_API_KEY, GOOGLE_API_KEY)
- Replit Deployment (published)
- Replit pnpm monorepo workspace
- Replit workflows (api-server, sceptrespan, mockup-sandbox)
