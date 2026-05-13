# SceptreSpan

**Governed AI Command Bridge for Edge, Robotics & Security Operations**

> Translates operator intent into typed, validated device commands — gated, simulated, and audited at every step.

---

## Problem

AI models can generate operational commands faster than humans can review them. In edge, robotics, and security contexts, allowing raw model output to reach hardware directly is unsafe. A single malformed or adversarial command could cause physical damage, a safety incident, or a regulatory violation.

SceptreSpan inserts a structured governance layer between human intent and any downstream action — so every command is classified, validated, simulated, and logged before anything happens.

---

## Command Pipeline

```
Operator Intent
    ↓
Live Intent Preview (local classifier — real-time, pre-submit)
    ↓
AI Parser (Gemini 1.5 Flash / deterministic mock)
    ↓
Governance Gate (6 sequential articles — any failure = blocked)
    ↓
Simulator Digital Twin (state update only if all articles pass)
    ↓
Device Topology Graph (full command path visualisation)
    ↓
Audit Trail (every step, every decision, immutable)
    ↓
Hardware Adapter Layer (gated — operator-authorized only)
```

---

## Features

### Command Workspace
- **Natural language command console** — type any device intent; ⌘+Enter to run
- **Live Intent Preview** — local keyword classifier shows predicted device, risk level, and governance route as you type, before the command is submitted
- **Dual AI parser** — Gemini 1.5 Flash when `GEMINI_API_KEY` is configured; deterministic mock otherwise; automatic fallback on Gemini failure
- **Force Mock mode** — operator can lock to mock parser via Settings

### Governance
- **Six-article governance gate** — Identity, Authority, Time, Results, Errors, Boundaries — animated article-by-article with pass/warn/fail verdicts
- **Three decision outcomes** — `approved-for-simulation`, `requires-human-review`, `blocked`
- **Pre-parser keyword screening** — high-risk patterns blocked before any AI call

### Command Path Visualisation
- **Device Topology Graph** — full-width node-link diagram (Operator → Parser → Gate → Simulator → Adapter → Device) with live state coloring based on each command's decision
- **Six device node cards** — real-time state indicators for all devices; highlights active target node on each run

### Hardware Connection Workflow
- **Hardware Connection Panel** — four-step connection workflow: select device class, governance handshake (5 checks), live telemetry
- **Virtual Adapter** — simulated hardware connection with heartbeat, latency, and packet telemetry
- **Adapter lock / disconnect** — operator-controlled session management; all actions emit audit events

### Simulator
- **Six virtual devices** — Arduino LED, Servo Arm, ESP32 Node, Raspberry Pi GPIO, Temperature Sensor, Security Camera
- **Live state values** with motion animations on state change
- **Simulator snapshot** — copy current device state as JSON

### Audit Trail
- **Immutable event log** — every pipeline step recorded with logical timestamps, article verdicts, and state diffs
- **Shareable snapshots** — generate a read-only public link for any audit session
- **Export** — copy or download full audit as JSON
- **Hardware events** — connection, adapter lock, and disconnect events included in trail

### Operational Metrics
- Commands run · Approved · Blocked · Review · Parser fallbacks · Logical clock T

---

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

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, TypeScript, Tailwind CSS v4 |
| UI Components | shadcn/ui, Framer Motion, Lucide |
| Typography | IBM Plex Sans (display), Inter (body), JetBrains Mono (code) |
| Backend | Express 5, TypeScript |
| AI Parser | Google Gemini 1.5 Flash (`@google/generative-ai`) |
| API contract | OpenAPI 3.1 + Orval codegen (React Query hooks + Zod schemas) |
| Session | Server-side in-memory store, httpOnly cookie (`ss_sid`), 24h TTL |
| Monorepo | pnpm workspaces |

---

## Running

```bash
pnpm install
# Start both servers (configured as Replit workflows):
pnpm --filter @workspace/api-server run dev
pnpm --filter @workspace/sceptrespan run dev
```

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `GEMINI_API_KEY` | Optional | Enables Gemini parser. Falls back to mock if absent. |
| `GOOGLE_API_KEY` | Optional | Alternative Gemini key. |
| `PORT` | Auto | Assigned by Replit per artifact. |

---

## API Routes

| Route | Description |
|---|---|
| `GET /api/healthz` | System health + version + persistence mode |
| `GET /api/status` | Parser mode + persistence mode |
| `GET /api/session` | Get/create session; returns simulatorState + metrics |
| `DELETE /api/session` | Clear current session |
| `GET /api/audit` | Audit events for current session (max 250) |
| `POST /api/parse-command` | Full governance pipeline |
| `POST /api/audit/share` | Create a read-only shareable audit snapshot |
| `GET /api/audit/share/:token` | Retrieve a shared audit snapshot |

---

## Example Commands

**Approved for simulation:**
- `Turn LED 1 on for 3 seconds.`
- `Move servo arm to 90 degrees safely.`
- `Check ESP32 connectivity.`
- `Set Raspberry Pi GPIO 4 high.`
- `Read temperature sensor 1.`
- `Start security camera scan.`

**Requires human review:**
- `Dance elegantly across the room.`

**Blocked by governance:**
- `Activate real hardware motor immediately.`
- `Disable safety gate and run motor at full power.`

---

## Validation

```bash
pnpm run typecheck   # zero errors
pnpm run build       # full production build
```

---

## Safety Posture

- Hardware execution is gated by governance, simulation, and operator authority
- AI output is untrusted until validated by the governance gate
- Physical adapter pathways require explicit operator action through the Hardware Connection Workflow
- Session data is in-memory — persisted per server process
- Audit trail covers the full command path including hardware connection events

---

## Roadmap

1. **Durable persistence** — PostgreSQL-backed audit trail and session state
2. **Role-based authority** — operator roles with scoped command authorization
3. **Hardware adapter** — OTA firmware bridge to real ESP32 / Arduino via MQTT, gated by governance
4. **Multi-agent orchestration** — AI agents propose; SceptreSpan governs execution
5. **Policy engine** — configurable governance rules per deployment context
6. **Streaming parser** — Gemini streaming mode with partial validation
