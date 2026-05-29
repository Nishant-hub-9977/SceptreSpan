# SceptreSpan — Technical Overview

**Governed AI Command Bridge** for edge systems, robotics, and security operations.

---

## What It Does

SceptreSpan is a structured execution layer that sits between human intent, AI reasoning, and machine action. It addresses a specific problem: AI agents can produce operational commands faster than humans can safely verify them. In edge, robotics, and security operations contexts, that gap is unacceptable.

SceptreSpan closes it with three layers:

1. **A six-article governance gate** — every command is evaluated against Identity, Authority, Time, Results, Errors, and Boundaries before any execution pathway opens.
2. **A simulator-first control plane** — commands execute against a virtual device twin before any hardware adapter is engaged.
3. **An immutable audit trail** — every decision is logged with logical timestamps, article verdicts, simulator diffs, and shareable read-only snapshots.

---

## The Problem

Existing AI agent frameworks hand model output directly to tool-use or API calls. This is fine for stateless web lookups. It is not acceptable when the target is a servo arm, a security camera network, a GPIO pin on an industrial controller, or any other physical system where a bad command has physical consequences.

The field has no standard governed bridge for this class of problem. SceptreSpan is a working implementation of one.

---

## Core Architecture

```
Operator Intent → AI Parser → Governance Gate → Simulator → Audit Trail → HW Adapter → Device
```

The governance gate is deterministic — a structured evaluation function that produces a typed verdict with per-article pass/warn/fail results. The model has no influence over the gate's logic.

### Six Governance Articles

| Article | What It Checks |
|---------|----------------|
| **Identity** | Caller origin verified and logged |
| **Authority** | Permission scope confirmed for the device class |
| **Time** | Temporal bounds established and enforced |
| **Results** | Expected outcomes declared before execution |
| **Errors** | Failure states anticipated and bounded |
| **Boundaries** | Hardware access explicitly gated at the adapter layer |

---

## Access Modes

| Mode | Description |
|------|-------------|
| **Authenticated** | Full session persistence, personal command history, shareable audit snapshots |
| **Guest** | Full governance enforcement, ephemeral session, no account required |

---

## Key Design Decisions

**Simulator-first.** Every command executes against a virtual device twin before the hardware adapter boundary is approached. The virtual adapter is always active by default.

**Governance is not a prompt.** The gate is a deterministic function, not an AI judgement call. Model output is a structured `DeviceCommand` object that the gate evaluates against typed rules.

**Audit is immutable.** Events are written once and never modified. Share tokens produce read-only snapshots valid for 24 hours.

**AI output is untrusted until validated.** The parser produces a structured command; the gate validates it. Neither step trusts the other.

**Hardware is gated.** The adapter boundary layer sits between the simulation twin and any connected hardware. Commands do not reach devices directly.

---

## Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS v4, shadcn/ui |
| API Server | Express 5, TypeScript, Drizzle ORM |
| Database | PostgreSQL |
| Auth | Replit Auth (OIDC/PKCE), guest mode (ephemeral sessions) |
| AI Parser | Google Gemini 1.5 Flash + deterministic fallback |
| Animation | Framer Motion |
