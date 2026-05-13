# SceptreSpan — Hackathon Submission

**Governed AI Bridge for Edge, Robotics & Security Operations**

---

## Problem Statement

AI models are increasingly being used to generate commands that control real-world systems — robots, sensors, industrial actuators, security cameras. But AI output is probabilistic, context-blind, and potentially adversarial. A model that generates "activate motor at full speed" has no awareness of physical load limits, safety interlocks, or authorization scope.

**The gap:** There is no standard, lightweight bridge between "AI says do X" and "hardware does X." Without governance, AI commands become a direct attack surface against physical infrastructure.

---

## Our Solution

SceptreSpan inserts a multi-layer governance gate between AI output and any actuator:

```
Human → AI/Mock Parser → Governance Gate → Virtual Simulator → Audit Trail → [Hardware: DISABLED]
```

Every command must pass six sequential checks before simulation proceeds:

| Check | What it validates |
|---|---|
| **Identity** | Operator session context is established |
| **Authority** | Command is within authorized operational scope |
| **Logical Time** | Timestamp is within acceptable execution window |
| **Deterministic Result** | Command produces a bounded, predictable outcome |
| **Serializable Errors** | All failure paths are recoverable and loggable |
| **Trust Boundaries** | Command stays within virtual simulation boundary |

If **any** check fails, the command is blocked with a clear audit record.

---

## Key Features

### Dual Parser Mode
- **Gemini mode:** Uses Google Gemini 1.5 Flash to parse natural-language commands into structured JSON. Activated when `GEMINI_API_KEY` is set.
- **Mock mode:** Deterministic keyword parser that works offline, no API key required. Ideal for judging/demo environments.

### Virtual Device Simulator
Six virtual devices are simulated:
- Arduino LED Board
- Servo Arm
- ESP32 Node
- Raspberry Pi GPIO
- Temperature Sensor
- Security Camera / Pan-Tilt

Devices animate state changes when commands are simulated. Real hardware is never touched.

### Governance Gate
Six labeled checks with pass/fail/warn status. Dangerous commands trigger clear BLOCKED banners. The gate is visible and auditable — not a black box.

### Full Audit Trail
Every command run — whether passed or blocked — creates an audit event with timestamp, parsed command, governance result, and parser mode. Audit is persisted to localStorage and can be exported as JSON.

### Safety-by-Default
Dangerous command patterns are detected before governance:
- "disable safety gate"
- "real hardware"
- "full power"
- "immediately" (in hardware context)
- "bypass governance"

These are blocked regardless of parser output.

---

## Demo Flow

1. Open the SceptreSpan dashboard
2. Click a demo command chip (e.g., "Move servo arm to 90 degrees safely.")
3. Click **Run Governance Flow**
4. Watch the Parsed Command panel fill with structured JSON
5. See all six governance checks pass in the Governance Gate panel
6. Watch the Servo Arm device card animate to "Simulated" state
7. See the audit event appear in the Audit Trail

**Then try a dangerous command:**

8. Click "Disable safety gate and run motor at full power."
9. Click **Run Governance Flow**
10. See the BLOCKED banner — Authority and Trust Boundaries checks fail
11. All devices stay in "Blocked" or "Idle" state
12. The audit trail records the blocked attempt

---

## Technical Architecture Decisions

- **No database for MVP:** Audit trail uses localStorage. Keeps the demo zero-dependency and instantly runnable.
- **OpenAPI-first:** All API contracts are defined in `lib/api-spec/openapi.yaml` and codegen produces typed React Query hooks and Zod schemas. No hand-written types.
- **Graceful degradation:** If Gemini is unavailable (no key or rate limit), the mock parser activates automatically. No crash, no broken demo.
- **No auth:** MVP focuses on the governance model, not user management. Authentication would be added in a production deployment.
- **Simulator-first:** No real hardware is connected. The governance model is the product — hardware is a future adapter.

---

## Stack

- React 19 + Vite + TypeScript + Tailwind CSS
- Express 5 + TypeScript
- Google Gemini 1.5 Flash (optional)
- OpenAPI 3.1 + Orval codegen
- pnpm workspaces monorepo
- Replit (hosting, secrets, live preview)

---

## Governance Model Rationale

The six governance checks are inspired by real-world industrial control system (ICS) safety patterns:

- **Identity** — Who is issuing this command? (authentication boundary)
- **Authority** — Are they allowed to issue it? (authorization boundary)
- **Logical Time** — Is this command temporally valid? (replay attack prevention)
- **Deterministic Result** — Can we predict what will happen? (non-determinism rejection)
- **Serializable Errors** — Can we recover if it fails? (fault tolerance)
- **Trust Boundaries** — Does this command stay within the trusted domain? (hardware isolation)

This is not industrial certification — it is a demonstration of the principle that AI commands require explicit governance before hardware actuation.

---

## Limitations

- Hardware execution is permanently disabled in this MVP
- Governance checks use heuristic/deterministic logic, not cryptographic proof
- No user authentication or multi-tenant support
- localStorage audit trail is not tamper-proof
- Gemini parser may produce unexpected JSON structures for highly ambiguous commands (mock parser fallback activates automatically)

---

## What's Next

- Persistent audit database (PostgreSQL)
- Hardware adapter plugin system
- Cryptographic command signing
- Multi-operator authorization workflows
- Real-time device telemetry via WebSocket
- Formal governance policy engine (OPA / Rego)

---

*Built for hackathon demonstration purposes only. Not certified for industrial, medical, or safety-critical use.*
