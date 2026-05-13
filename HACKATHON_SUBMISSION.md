# SceptreSpan

**Governed AI Command Bridge for Edge, Robotics & Security Operations**

---

## Problem

AI models are increasingly used to generate commands for real-world systems — robots, sensors, industrial actuators, security cameras. But AI output is probabilistic, context-blind, and potentially adversarial. A model that generates "activate motor at full speed" has no awareness of physical load limits, safety interlocks, or authorization scope.

**The gap:** There is no standard, lightweight governance layer between "AI says do X" and "hardware does X." Without one, AI commands become a direct attack surface against physical infrastructure.

---

## Why This Matters

**Enterprise security:** AI-controlled access systems, pan-tilt cameras, and lock controllers are increasingly deployed. An adversarial prompt injection could unlock a secure door or disable an alarm.

**Edge computing:** ESP32 nodes and Raspberry Pi GPIO controllers are widely used in industrial sensing and actuation. Model output fed directly to GPIO is unsafe.

**Robotics:** Servo actuators and motor controllers can cause physical damage when commanded outside safe operating bounds.

**The cost of missing governance:** One unchecked AI command can cause a safety incident, regulatory violation, or physical harm.

---

## Solution

SceptreSpan inserts a governed bridge between operator intent, AI reasoning, simulated state, and hardware execution.

```
Operator Intent
    ↓
Live Intent Preview (local keyword classifier — real-time, pre-submit)
    ↓
AI Parser (Gemini 1.5 Flash / deterministic mock)
    ↓
Governance Gate (six sequential articles — any failure = blocked)
    ↓
Simulator Digital Twin (updates only if all articles pass)
    ↓
Device Topology Graph (visual command path — Operator → Gate → Adapter → Device)
    ↓
Hardware Adapter Layer (gated — operator-authorized, connection-workflow guarded)
    ↓
Immutable Audit Trail (every step, every decision, shareable)
```

Every command passes through six sequential governance articles before anything is executed. The audit trail records every decision. Hardware connection is a four-step governed workflow, not a direct toggle.

---

## Features Delivered

### Live Intent Preview
As the operator types, a local keyword classifier predicts the target device, risk level, and expected governance route — before the command is submitted. No API call required.

### Device Topology Graph
A full-width command path visualisation: six nodes (Operator → AI Parser → Governance Gate → Simulator → Hardware Adapter → Device), live-colored on each run. Below the graph, all six device nodes show real-time state with the active target highlighted.

### Hardware Connection Workflow
A four-step wizard: select device class, governance handshake (five checks: Identity, Authority, Hardware Boundary, Simulation Required, Audit Trail), live telemetry (heartbeat, latency, packet count). All actions emit audit events. The adapter boundary is always enforced.

### Governance Gate
Six sequential articles — Identity, Authority, Time, Results, Errors, Boundaries. Any failure blocks the command. Any warning routes to human review. All-pass enables simulation only.

### Virtual Device Simulator
Six edge nodes modelled: Arduino LED, Servo Arm, ESP32 Node, Raspberry Pi GPIO, Temperature Sensor, Security Camera. State updates with Framer Motion animations on each approved run.

### Immutable Audit Trail
Every pipeline step is logged with logical timestamps, article verdicts, simulator diffs, and hardware connection events. Sessions are shareable as read-only public links. Full JSON export.

---

## Walkthrough

1. Open SceptreSpan — landing page shows "Governed command for edge systems"
2. Log in → dashboard loads with Device Topology Graph, Command Console, and Hardware Connection Panel
3. Type `Turn LED 1 on for 3 seconds.` — Live Intent Preview shows "Arduino LED Board · safe" before submission
4. Run → parser, gate (all six articles pass), simulator all animated; Device Topology lights up the full path; audit trail records events
5. Type `Activate real hardware motor immediately.` — Live Intent Preview shows "blocked" prediction
6. Run → Authority + Boundaries fail; command blocked; simulator unchanged; topology shows red at gate
7. Connect a device via Hardware Connection Panel → five-check handshake runs; heartbeat starts; connection event in audit trail
8. Export audit trail as JSON — or share as a read-only link

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│  Browser (React 19 + Vite + Tailwind v4)                        │
│                                                                  │
│  ┌──────────────────┐  ┌──────────────────────────────────────┐ │
│  │ Command Console  │  │ Device Topology Graph                │ │
│  │ + Live Intent    │  │ (full-width command path visual)     │ │
│  │   Preview        │  └──────────────────────────────────────┘ │
│  └──────────────────┘                                           │
│  ┌──────────────────┐  ┌──────────────────────────────────────┐ │
│  │ Governance Gate  │  │ Parsed Command                       │ │
│  │ (6 articles,     │  └──────────────────────────────────────┘ │
│  │  animated)       │  ┌──────────────────────────────────────┐ │
│  └──────────────────┘  │ Hardware Connection Panel            │ │
│  ┌──────────────────┐  │ (4-step workflow + telemetry)        │ │
│  │ Simulator Twin   │  └──────────────────────────────────────┘ │
│  │ (6 devices)      │  ┌──────────────────────────────────────┐ │
│  └──────────────────┘  │ Audit Trail (events + share link)   │ │
│                        └──────────────────────────────────────┘ │
└──────────────────────────┬──────────────────────────────────────┘
                           │ POST /api/parse-command
                           │ GET  /api/session + /api/audit
                           │ POST /api/audit/share
┌──────────────────────────▼──────────────────────────────────────┐
│  Express 5 API Server                                            │
│  ┌────────────────┐  ┌──────────────────────────────────────┐   │
│  │ Session Store  │  │ Parse Command Route                  │   │
│  │ (in-memory,    │  │  1. Keyword pre-screen               │   │
│  │  cookie-bound) │  │  2. Parse (Gemini / Mock fallback)   │   │
│  └────────────────┘  │  3. Six-article Governance Gate      │   │
│                      │  4. Simulator State Update           │   │
│                      │  5. Audit Event Assembly             │   │
│                      └──────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

---

## Governance Articles

| Article | What it checks |
|---|---|
| Identity | Operator session established via server-issued cookie |
| Authority | Command within authorized scope |
| Time | Logical timestamp within valid execution window |
| Results | Outcome is deterministic, bounded, reversible |
| Errors | All failure paths serializable and recoverable |
| Boundaries | Command stays within virtual trust boundary |

---

## Tech Stack

| Component | Technology |
|---|---|
| Frontend | React 19, Vite, TypeScript, Tailwind CSS v4 |
| UI | shadcn/ui, Framer Motion, Lucide |
| Typography | IBM Plex Sans · Inter · JetBrains Mono |
| Backend | Express 5, TypeScript |
| AI Parser | Google Gemini 1.5 Flash |
| API Contract | OpenAPI 3.1 + Orval codegen (React Query + Zod) |
| Session | Server-side in-memory store, httpOnly cookie |
| Monorepo | pnpm workspaces |
| Hosting | Replit (deployed) |

---

## Replit Capabilities Used

- **Replit Secrets** — `GEMINI_API_KEY` stored securely, never exposed to frontend
- **Replit Deployment** — published and live at `.replit.app`
- **Replit pnpm Workspaces** — monorepo with shared API contract and generated client
- **Replit Workflows** — concurrent services (api-server, sceptrespan, sceptrespan-demo, sceptrespan-pitch)
- **Replit Agent** — used throughout development for component generation, architecture, and debugging

---

## Artifacts

| Artifact | Description |
|---|---|
| `sceptrespan` | Main application — governed command workspace |
| `api-server` | Express 5 governance API |
| `sceptrespan-pitch` | 8-slide pitch deck |
| `sceptrespan-demo` | 30-second animated motion graphics demo video |

---

## Safety Posture

- Physical hardware execution is permanently gated by governance, simulation, and operator authority
- AI output is treated as untrusted until validated by the governance gate
- All commands pass through the digital twin before any adapter pathway opens
- Audit trail captures the complete decision record — including hardware connection events
- Session data is in-memory; a PostgreSQL upgrade path provides durable persistence

---

## Roadmap

1. **Durable persistence** — PostgreSQL-backed audit trail and session state
2. **Role-based authority** — operator roles with scoped command authorization
3. **Hardware adapter** — OTA firmware bridge to real ESP32 / Arduino via MQTT, gated by governance
4. **Multi-agent orchestration** — AI agents propose; SceptreSpan governs execution
5. **Policy engine** — configurable governance rules per deployment context
6. **Streaming parser** — Gemini streaming mode with partial validation
