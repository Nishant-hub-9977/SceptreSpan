# SceptreSpan — LabLab Submission

**Track:** AI Safety / Governed AI Systems  
**Team:** SceptreSpan  
**Live URL:** https://sceptrespan.replit.app

---

## What It Does

SceptreSpan is a governed AI command bridge that sits between human intent, AI reasoning, and machine action. It addresses a specific, underserved problem: AI agents can produce operational commands faster than humans can safely verify them. In edge, robotics, and security operations contexts, that gap is not acceptable.

SceptreSpan closes the gap with three layers:

1. **A six-article governance gate** — every command is evaluated against Identity, Authority, Time, Results, Errors, and Boundaries before any execution pathway opens.
2. **A simulator-first control plane** — commands execute against a virtual device twin before any hardware adapter is engaged.
3. **An immutable audit trail** — every decision is logged with logical timestamps, article verdicts, simulator diffs, and shareable read-only snapshots.

---

## The Problem

Existing AI agent frameworks hand model output directly to tool-use or API calls. This is fine for stateless web lookups. It is not fine when the target is a servo arm, a security camera network, a GPIO pin on an industrial controller, or any other physical system where a bad command has physical consequences.

The field has no standard governed bridge for this class of problem. SceptreSpan is a working implementation of one.

---

## Core Architecture

```
Operator Intent → AI Parser → Governance Gate → Simulator → Audit Trail → HW Adapter → Device
```

The governance gate is not a prompt. It is a deterministic, structured evaluation function that produces a typed verdict with per-article pass/warn/fail results. The model has no influence over the gate's logic.

### Six Governance Articles

| Article | What It Checks |
|---------|----------------|
| Identity | Caller is authenticated and their origin is logged |
| Authority | Operator has permission for this device class and action |
| Time | Command is within valid temporal bounds |
| Results | Expected outcome is declared and bounded before execution |
| Errors | Failure modes are anticipated and handled |
| Boundaries | Hardware access is gated at the adapter layer |

All six must pass for a command to be approved. Any failure produces a blocked verdict with the failing article(s) identified.

---

## Technical Highlights

- **Dual parser**: Gemini NLP with a deterministic keyword fallback — either mode produces the same typed `DeviceCommand` schema
- **Live Intent Preview**: local classifier shows predicted device, risk level, and governance route as the operator types
- **Device Topology Graph**: visual node-link diagram showing the active command path after each run
- **Hardware Connection Panel**: four-step governed workflow with a five-check governance handshake before any virtual adapter is activated
- **Shareable audit snapshots**: read-only 24-hour tokens for compliance review or incident sharing
- **Session metrics**: live counters for commands, approvals, blocks, review flags, and fallback activations

---

## What Makes It Different

Most AI safety work focuses on model alignment — making the model less likely to produce harmful output. SceptreSpan takes a different approach: treat model output as untrusted regardless of alignment, and enforce a structured governance layer downstream. The two approaches are complementary. SceptreSpan is the enforcement layer.

This is not a chatbot safety filter. It is a command execution governance framework for physical systems.

---

## Stack

React 19 + TypeScript + Vite + Tailwind CSS v4 + shadcn/ui (frontend)  
Express 5 + Drizzle + PostgreSQL (API + persistence)  
Replit Auth OIDC/PKCE (operator authentication)  
Google Gemini API (optional NLP parser)  
Framer Motion (UI animation)

---

## What's Next

- Real serial/USB hardware adapter integration (the boundary layer is already defined)
- Multi-operator workspace with role-scoped authority articles
- Webhook-based audit forwarding for SIEM integration
- Extended article set for domain-specific governance profiles (medical, industrial, automotive)
