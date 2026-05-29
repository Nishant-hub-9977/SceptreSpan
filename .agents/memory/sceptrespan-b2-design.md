---
name: SceptreSpan B v2 Design Direction
description: Approved final design system for the SceptreSpan live app — Refined Institutional Bridge. Color palette, fonts, layout zones, and key conventions.
---

## Design Direction: Refined Institutional Bridge (B v2)

User explicitly approved this direction. Do NOT revert to previous styles.

### Color Palette

**Light mode** (`:root`)
- Background: `38 22% 95%` → `#F6F3EE` warm linen
- Foreground: `240 24% 15%` → `#1C1C2E` dark graphite-navy
- Primary: `155 60% 26%` → `#1A6B4A` forest green
- Destructive: `0 62% 29%` → `#7C1B1B` deep burgundy
- Border: `35 12% 84%` → `#DDD8CF` warm grey

**Dark mode** (`.dark`)
- Background: `150 20% 6%` → `#0A0F0D` deep green-black
- Foreground: `40 18% 88%` → `#E8E4DC` warm off-white
- Primary: `148 58% 39%` → `#2A9D60` forest green
- Destructive: `35 73% 45%` → `#C97820` amber (institutional, not alarming)
- Border: `145 20% 18%` → muted teal-tinted

### Typography
- `--font-display`: `'Cormorant Garamond', 'IBM Plex Sans', 'Inter', serif` — editorial serif for section headers, card titles, zone headings
- `--font-mono`: `'JetBrains Mono', monospace` — command input, badges, data
- `--font-sans`: `'Inter', sans-serif` — body text

### Border Radius
- `--radius: 0.125rem` — near-zero for sharp institutional corners (not round)

### Layout: Five Zones
1. **Masthead** — sticky dark bar (`#1C1C2E` / `#080D0B`), Hexagon icon, governance active indicator
2. **Protocol Rail** — numbered stages (01 INTENT → 06 HARDWARE ADAPTER), active stage highlighted with primary color
3. **Command Workspace** — 8/12 command console + 4/12 governance verdict (xl breakpoint); `CinematicSection variant="hero"`
4. **Virtual Device Simulator** — four groups (Sensors / Actuators / Network Nodes / Security Devices); `CinematicSection variant="simulator"`
5. **Hardware + Immutable Ledger** — 5/12 HardwareConnectionPanel + 7/12 audit trail; `CinematicSection variant="audit"`
6. **Footer** — dark bar matching masthead, quiet metrics strip

**Why:** User rejected previous generic SaaS aesthetic. B v2 provides editorial/institutional mood matching edge/robotics/security audience without cyberpunk neon or amateurish gradients.

**How to apply:** Any future UI additions to home.tsx or the dashboard should use `--font-display` for section headers, `text-primary` for success/active states, `text-destructive` for blocked states. New cards should use `border border-border bg-card shadow-sm` with no rounded-xl corners.
