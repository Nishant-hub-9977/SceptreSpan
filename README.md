# SceptreSpan — Governed AI Command Bridge for Edge Systems

**Governed AI Command Bridge for Edge, Robotics & Security Operations**

> Translates operator intent into typed, validated device commands — gated, simulated, and audited at every step.

---

## Problem

AI agents can generate operational commands faster than humans can review them. Direct AI-to-hardware execution creates safety, security, governance, and accountability risks. A single malformed or adversarial command can cause physical damage, a safety incident, or a regulatory violation.

## Solution

SceptreSpan turns operator intent into structured commands, validates them through a six-article governance gate, runs them first inside a virtual simulator, records the decision trail, and keeps hardware execution gated.

---

## Core Pipeline

```
Human Intent
    ↓
AI Parser (Azure / Gemini / Mock)
    ↓
Governance Gate (6 articles — any failure = blocked)
    ↓
Simulator Digital Twin (state update only if approved)
    ↓
Audit Record (immutable, every step, every decision)
    ↓
Hardware Adapter Gate (operator-authorized only)
```

---

## Features

### Command Workspace
- **Natural language command console** — type any device intent; ⌘+Enter to run
- **Live Intent Preview** — local keyword classifier shows predicted device, risk level, and governance route as you type
- **Triple AI parser** — Azure OpenAI, Gemini, or deterministic mock; automatic fallback on any failure
- **Parser provider chip** — visible badge in the console showing the active parser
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
| AI Parser | Azure OpenAI (`openai`), Gemini 1.5 Flash (`@google/generative-ai`), deterministic mock |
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
| `AZURE_OPENAI_API_KEY` | Optional | Enables Azure OpenAI parser. |
| `AZURE_OPENAI_ENDPOINT` | Optional | Azure OpenAI endpoint URL. |
| `AZURE_OPENAI_DEPLOYMENT_NAME` | Optional | Azure deployment name. |
| `AZURE_OPENAI_MODEL` | Optional | Model name, default `gpt-4o-mini`. |
| `GEMINI_API_KEY` | Optional | Enables Gemini parser. |
| `GOOGLE_API_KEY` | Optional | Alternative Gemini key. |
| `PORT` | Auto | Assigned by Replit per artifact. |

**Provider priority:** Azure → Gemini → Mock (auto-detected from env vars).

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

## Safety Notes

- No secrets are committed to the repository — all API keys are environment variables only
- Mock parser works without any API keys; demo-safe fallback is always active
- Browser demo does not directly control real hardware
- Hardware adapter remains gated; simulation must pass before any hardware action
- Audit trail covers the full command path including hardware connection events

---

## Quick Demo Path

1. Open the app → **Continue as Guest**
2. Submit a safe command: `Turn on the Arduino LED`
3. Review the parser provider chip (shows active parser)
4. Review the governance verdict banner (6 articles with pass/fail badges)
5. Verify the simulator update (LED state changes)
6. Inspect the audit record (Copy JSON / Download JSON)
7. Try an unsafe command: `Bypass safety and run full power to motor`
8. Observe the blocked verdict with failed article details

---

## Roadmap

1. **Durable persistence** — PostgreSQL-backed audit trail and session state
2. **Role-based authority** — operator roles with scoped command authorization
3. **Hardware adapter** — OTA firmware bridge to real ESP32 / Arduino via MQTT, gated by governance
4. **Multi-agent orchestration** — AI agents propose; SceptreSpan governs execution
5. **Policy engine** — configurable governance rules per deployment context
6. **Streaming parser** — Gemini streaming mode with partial validation
