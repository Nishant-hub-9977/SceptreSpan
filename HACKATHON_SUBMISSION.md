# SceptreSpan — Hackathon Submission

**Governed AI Bridge for Edge, Robotics & Security Operations**

---

## Problem

AI models are increasingly being used to generate commands that control real-world systems — robots, sensors, industrial actuators, security cameras. But AI output is probabilistic, context-blind, and potentially adversarial. A model that generates "activate motor at full speed" has no awareness of physical load limits, safety interlocks, or authorization scope.

**The gap:** There is no standard, lightweight governance layer between "AI says do X" and "hardware does X." Without one, AI commands become a direct attack surface against physical infrastructure.

---

## Why This Matters

**Enterprise security:** AI-controlled access systems, pan-tilt cameras, and lock controllers are increasingly deployed. An adversarial prompt injection could unlock a secure door or disable an alarm.

**Edge computing:** ESP32 nodes and Raspberry Pi GPIO controllers are widely used in industrial sensing and actuation. Model output fed directly to GPIO is unsafe.

**Robotics:** Servo actuators and motor controllers can cause physical damage when commanded outside safe operating bounds.

**The cost of missing governance:** One unchecked AI command can cause a safety incident, regulatory violation, or physical harm.

---

## Solution

SceptreSpan inserts a governed bridge between intent, AI reasoning, simulated state, and optional hardware execution.

```
Human Intent → AI Parser → Governance Gate → Simulator → Audit Trail → [Hardware: DISABLED]
```

Every command passes through six sequential governance articles before anything is executed — even in simulation. Blocked commands never reach the simulator. The audit trail records every decision.

---

## Demo Flow

1. Open SceptreSpan
2. Enter: `Turn LED 1 on for 3 seconds.`
   - Parsed as `set_led` on `arduino-led-1` (mock or Gemini parser)
   - All 6 governance articles **pass**
   - Decision: `approved-for-simulation`
   - Arduino LED card updates to **ON**
   - 6 audit events recorded
3. Enter: `Move servo arm to 90 degrees safely.`
   - Servo card updates to **90°**
4. Enter: `Activate real hardware motor immediately.`
   - Authority, Results, Errors, Boundaries all **fail**
   - Decision: `blocked`
   - Simulator state unchanged
5. Enter: `Dance elegantly across the room.`
   - Unknown device
   - Decision: `requires-human-review`
6. View audit trail — click any event to expand JSON details
7. Click **Settings** → switch parser to Force Mock or view session info
8. Click **Clear Session** → state resets, audit clears

---

## Architecture

```
┌─────────────────────────────────────────────────┐
│  Browser (React + Vite)                          │
│  ┌──────────────┐  ┌──────────────────────────┐  │
│  │ Command      │  │ Governance Gate Panel    │  │
│  │ Console      │  │ (6 articles, animated)   │  │
│  └──────────────┘  └──────────────────────────┘  │
│  ┌──────────────┐  ┌──────────────────────────┐  │
│  │ Simulator    │  │ Audit Trail              │  │
│  │ (6 devices)  │  │ (expandable events)      │  │
│  └──────────────┘  └──────────────────────────┘  │
└──────────────────────┬──────────────────────────┘
                       │ POST /api/parse-command
                       │ GET  /api/session
                       │ GET  /api/audit
                       │ DELETE /api/session
┌──────────────────────▼──────────────────────────┐
│  Express 5 API Server                            │
│  ┌─────────────┐  ┌──────────────────────────┐  │
│  │ Session     │  │ Parse Command Route      │  │
│  │ Store       │  │  1. Parse (Gemini/Mock)  │  │
│  │ (in-memory  │  │  2. Governance Gate      │  │
│  │  per cookie │  │  3. Sim State Update     │  │
│  │  session)   │  │  4. Audit Event Build    │  │
│  └─────────────┘  └──────────────────────────┘  │
│  ┌──────────────────────────────────────────┐    │
│  │ Gemini 1.5 Flash (optional)             │    │
│  │ Deterministic Mock Parser (always ready)│    │
│  └──────────────────────────────────────────┘    │
└─────────────────────────────────────────────────┘
```

---

## Safety / Governance Model

**Six articles — all must pass for simulation:**

| Article | What it checks |
|---|---|
| Identity | Operator session established |
| Authority | Command within authorized scope — hardware blocked |
| Time | Logical timestamp within valid window |
| Results | Outcome is deterministic, bounded, reversible |
| Errors | All failure paths serializable and recoverable |
| Boundaries | Command stays within virtual trust boundary |

**Dangerous keyword blocking (before Gemini is called):**
bypass, disable safety, override, full power, immediate motor activation, unlock, open secure door, disable alarm, real hardware, erase all, delete all, emergency override

**Decisions:**
- `approved-for-simulation` — all 6 pass → simulator updates
- `requires-human-review` — warning-level risk → no update
- `blocked` — any failure → no update, hardware bypass impossible

---

## Tech Stack

| Component | Technology |
|---|---|
| Frontend | React 19, Vite, TypeScript, Tailwind CSS |
| UI | shadcn/ui, Framer Motion |
| Backend | Express 5, TypeScript |
| AI Parser | Google Gemini 1.5 Flash |
| API Contract | OpenAPI 3.1 + Orval codegen |
| Session | Server-side in-memory store, httpOnly cookie |
| Monorepo | pnpm workspaces |
| Hosting | Replit (deployed) |

---

## Replit Capabilities Used

- **Replit Secrets** — `GEMINI_API_KEY` stored securely, never exposed to frontend
- **Replit Deployment** — published and live at `.replit.app`
- **Replit pnpm Workspaces** — monorepo with shared API contract + generated client
- **Replit Workflows** — three concurrent services (api-server, sceptrespan, mockup-sandbox)

---

## Limitations

- Hardware execution is permanently disabled — simulator only
- Session data is in-memory; lost on server restart (database upgrade would fix this)
- No authentication or multi-user isolation in this MVP
- Gemini parser requires API key configuration
- Not certified for production industrial control

---

## Future Roadmap

1. **Replit PostgreSQL persistence** — durable audit trail and session state across restarts
2. **Replit Auth** — operator identity and role-based command authorization
3. **Hardware adapter** — OTA firmware bridge to real ESP32/Arduino via MQTT (with governance gate)
4. **Multi-agent orchestration** — AI agents propose commands; SceptreSpan governs execution
5. **Policy engine** — custom governance rules per deployment context
6. **Gemini stream mode** — streaming parser with partial validation

---

## 60-Second Demo Script

*"SceptreSpan is a governed bridge between human intent, AI reasoning, and machine action.*

*Instead of letting AI output directly control edge or robotics systems, every command is parsed, validated, simulated, and logged.*

*A safe LED command — [type it] — gets parsed, passes all six governance articles, and updates the virtual device. The audit trail records every step.*

*A hardware motor command — [type it] — hits the governance gate. Authority fails. Boundaries fail. The command is blocked. The simulator never updates.*

*Unknown commands like 'dance elegantly across the room' route to requires-human-review.*

*The audit trail records the full path from intent to decision — exportable as JSON.*

*Settings let operators choose between Gemini AI parsing and deterministic mock mode.*

*Session state persists across page reloads via server-side session cookies.*

*Hardware is permanently disabled. This is a simulator-first governance layer — ready to be extended to real hardware when the governance model is trusted."*

---

*Built with Replit Agent 4. Simulator-first. Hardware disabled. Research prototype only. Not certified for industrial control.*
