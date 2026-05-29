# SceptreSpan

**Governed AI Command Bridge** — a structured execution layer that translates operator intent into typed device commands, validates each action through a six-article governance gate, and records every decision in an immutable audit trail.

Designed for edge systems, robotics, and security operations where direct AI-to-hardware execution is not acceptable.

---

## Architecture

```
Operator Intent
     │
     ▼
  AI Parser              ← Gemini NLP or deterministic fallback
     │
     ▼
Governance Gate          ← Six-article safety evaluation
     │
     ├─ blocked ──────── Audit Trail (verdict logged, execution halted)
     ├─ review ───────── Audit Trail (flagged for human review)
     │
     ▼ approved
  Simulator              ← Virtual device twin executes first
     │
     ▼
Audit Trail              ← Immutable decision record
     │
     ▼
HW Adapter Layer         ← Gated boundary (virtual adapter active by default)
     │
     ▼
  Device                 ← Arduino, ESP32, RPi, Servo, Sensor, Camera
```

Every command travels this path without exception. There is no bypass.

---

## Governance Gate — Six Articles

Each command is evaluated against six articles before any execution pathway opens:

| # | Article | Check |
|---|---------|-------|
| 1 | **Identity** | Caller origin is verified and logged |
| 2 | **Authority** | Permission scope is confirmed for the device class |
| 3 | **Time** | Temporal bounds are established and enforced |
| 4 | **Results** | Expected outcomes are declared before execution |
| 5 | **Errors** | Failure states are anticipated and bounded |
| 6 | **Boundaries** | Hardware access is explicitly gated at the adapter layer |

A command is approved only when all six articles pass. Partial passes produce a `requires-human-review` decision with per-article verdicts.

---

## Access Modes

| Mode | Behaviour |
|------|-----------|
| **Authenticated** | Full session persistence, personal command history, shareable audit links |
| **Guest** | Full governance enforcement, ephemeral session (not persisted between visits), no account required |

Guest mode enables immediate exploration of the full command pipeline — governance gate, simulator, and audit trail — without requiring authentication. All governance rules apply equally to guest sessions.

---

## Features

### Command Console
- Natural language input with `⌘+Enter` shortcut
- Live Intent Preview — keyword classifier shows predicted device, risk level, and governance route as you type
- Quick command chips covering safe, ambiguous, and unsafe examples

### Device Topology Graph
- Visual node-link diagram: Operator → Parser → Governance Gate → Simulator → HW Adapter → Device
- Highlights the active path after each command run
- Per-node status: idle, active, blocked, review, pending

### Virtual Device Simulator
Six fully-modelled edge nodes updated in real time:
- **Arduino LED Board** — on/off state with duration
- **Servo Arm** — angle control (0–180°)
- **ESP32 Node** — Wi-Fi connectivity state
- **Raspberry Pi GPIO** — pin high/low
- **Temperature Sensor** — ambient reading
- **Security Camera** — pan-tilt mode (idle, scan, blocked)

### Hardware Connection Panel
Four-step governed workflow:
1. Select device class (Arduino, ESP32, RPi, Servo, Sensor, Camera)
2. Governance handshake — five checks: Identity, Authority, Hardware Boundary, Simulation Required, Audit Trail
3. Virtual adapter active — heartbeat, latency, packet count, and safety state tracked live
4. Disconnect with full audit event logged

### Audit Trail
- Every command decision logged with logical timestamps and article verdicts
- Expandable detail view per event
- Copy as JSON, export to file, or generate a shareable read-only link (24 h token)

### Session Metrics
Live counters: total commands, approved, blocked, review, fallback parser activations, logical time.

---

## Parser Modes

| Mode | Behaviour |
|------|-----------|
| **Auto** | Uses Gemini when `GEMINI_API_KEY` is set; falls back to deterministic parser |
| **Mock (forced)** | Always uses the deterministic keyword parser, no AI dependency |

The parser produces a typed `DeviceCommand` object with device class, device ID, action, parameters, and confidence score.

---

## Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS v4, shadcn/ui |
| API Server | Express 5, TypeScript |
| Database | PostgreSQL via Drizzle ORM |
| Auth | Replit Auth (OIDC/PKCE), operator-scoped sessions, guest mode |
| AI | Google Gemini (optional), deterministic fallback parser |
| Animation | Framer Motion |

---

## Development

```bash
# Install dependencies
pnpm install

# Start all services (frontend + API server)
pnpm run dev

# Frontend only
pnpm --filter @workspace/sceptrespan run dev

# API server only
pnpm --filter @workspace/api-server run dev
```

The frontend runs at `http://localhost:<PORT>/sceptrespan/`.  
The API server runs at `http://localhost:<API_PORT>/`.

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `SESSION_SECRET` | Yes | Session encryption key |
| `GEMINI_API_KEY` | No | Enables Gemini NLP parser |
| `REPLIT_DOMAINS` | Auto | Set by Replit for auth redirect |

---

## Design Principles

**Simulator-first.** Every command executes against the virtual device twin before any hardware adapter is engaged. The virtual adapter is always active by default.

**Governance cannot be bypassed.** There is no API endpoint or UI affordance that routes a command around the six-article gate.

**Audit is immutable.** Events are written once and never modified. Share tokens produce read-only snapshots.

**AI output is untrusted until validated.** The parser's output is a structured command object, not raw model text. It is evaluated by a deterministic gate before anything happens.

**Hardware is gated.** The adapter boundary layer sits between the simulation twin and any connected hardware. Commands do not reach devices directly.
