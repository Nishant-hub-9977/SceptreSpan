import { Shield, Cpu, Activity, Lock, Eye, Zap, Sun, Moon, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/lib/theme";
import { motion } from "framer-motion";

interface Props {
  onLogin: () => void;
  onGuest?: () => void;
  isLoading?: boolean;
}

const FEATURES = [
  {
    icon: Shield,
    title: "Six-Article Governance Gate",
    desc: "Every command passes Identity, Authority, Time, Results, Errors, and Boundaries validation before any execution pathway is opened.",
  },
  {
    icon: Cpu,
    title: "Dual AI Parser",
    desc: "Gemini-powered NLP with a deterministic fallback — intent is parsed into typed, validated device commands with confidence scores.",
  },
  {
    icon: Activity,
    title: "Virtual Device Simulator",
    desc: "Six fully-modelled edge nodes — Arduino, ESP32, Raspberry Pi, servo, sensor, and security camera — update in real time.",
  },
  {
    icon: Eye,
    title: "Immutable Audit Trail",
    desc: "Every decision is logged with logical timestamps, article verdicts, simulator diffs, and shareable read-only snapshots.",
  },
  {
    icon: Lock,
    title: "Hardware Adapter Layer",
    desc: "A gated adapter boundary sits between the simulation twin and any connected hardware — commands never reach devices directly.",
  },
  {
    icon: Zap,
    title: "Operator-Scoped Workspace",
    desc: "Each session is isolated, authenticated, and persisted per operator with full command history and token rotation.",
  },
];

const CARD_VARIANTS = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.4, ease: "easeOut" as const },
  }),
};

export default function AuthGate({ onLogin, onGuest, isLoading }: Props) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">

      {/* ── Top bar ─────────────────────────────────────────────────────── */}
      <header className="border-b border-border/40 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded bg-emerald-700/15 dark:bg-emerald-500/20 border border-emerald-700/30 dark:border-emerald-500/40 flex items-center justify-center">
            <Shield className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
          </div>
          <span className="font-display text-sm font-semibold tracking-widest text-foreground uppercase">
            SceptreSpan
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] text-muted-foreground tracking-[0.2em] uppercase hidden sm:block">
            governed ai command bridge
          </span>
          <button
            onClick={toggleTheme}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="h-7 w-7 flex items-center justify-center rounded border border-border/60 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
        </div>
      </header>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <main className="hero-grain hero-blueprint flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">

        {/* Tag */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-emerald-700/20 dark:border-emerald-500/20 bg-emerald-700/6 dark:bg-emerald-500/8 px-5 py-1.5"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-700 dark:bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[11px] text-emerald-700 dark:text-emerald-400 tracking-[0.18em] uppercase">
            Edge · Robotics · Security Ops
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] leading-[1.1] mb-5 text-foreground max-w-3xl"
        >
          Governed command{" "}
          <span className="text-emerald-700 dark:text-emerald-400 italic">for edge systems.</span>
        </motion.h1>

        {/* Body */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="max-w-xl text-muted-foreground text-base leading-[1.75] mb-10 font-normal"
        >
          SceptreSpan translates operator intent into typed device commands,
          validates each action through a six-article governance gate, and
          visualises the outcome across simulated hardware pathways —
          with a full audit trail and an immutable decision record.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="flex flex-col items-center gap-3"
        >
          <Button
            size="lg"
            disabled={isLoading}
            onClick={onLogin}
            className="bg-emerald-700 dark:bg-emerald-600 hover:bg-emerald-800 dark:hover:bg-emerald-500 text-white font-semibold px-10 py-3 rounded-lg text-sm tracking-wide transition-all shadow-sm"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="h-3.5 w-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                Connecting…
              </span>
            ) : (
              "Enter Secure Workspace"
            )}
          </Button>
          {onGuest && (
            <button
              onClick={onGuest}
              className="text-muted-foreground hover:text-foreground text-xs font-mono tracking-wide underline underline-offset-4 transition-colors"
            >
              Continue in Demo Sandbox
            </button>
          )}
          <p className="text-muted-foreground text-xs font-mono tracking-wide">
            Secure account access · Operator-scoped workspace
          </p>

        </motion.div>
      </main>

      {/* ── Divider ──────────────────────────────────────────────────────── */}
      <div className="px-6 max-w-4xl mx-auto w-full">
        <div className="border-t border-border/50" />
      </div>

      {/* ── Spec Sheet Technical Section ─────────────────────────────────── */}
      <section className="px-6 py-14 max-w-4xl mx-auto w-full">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <p className="font-mono text-[10px] text-muted-foreground tracking-[0.2em] uppercase mb-2">
            Technical Specifications
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-[-0.02em] text-foreground">
            SceptreSpan <span className="italic text-emerald-700 dark:text-emerald-400">Spec Sheet</span>
          </h2>
        </motion.div>

        {/* Spec Sheet Grid — Two-column technical layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-8">
          {/* Left: Specs Table */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-4 rounded-xl border border-border/50 bg-card/70 p-5"
          >
            <div className="space-y-3">
              {[
                { label: "Platform", value: "Edge-Native" },
                { label: "Devices", value: "6 Node Types" },
                { label: "Parser", value: "Dual AI Engine" },
                { label: "Governance", value: "6-Article Gate" },
                { label: "Latency", value: "< 50ms" },
                { label: "Audit", value: "Immutable Trail" },
                { label: "Simulator", value: "Hardware-Twin" },
                { label: "Security", value: "Token-Rotated" },
              ].map((spec, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-border/30 last:border-0">
                  <span className="font-mono text-[10px] text-muted-foreground tracking-[0.12em] uppercase">{spec.label}</span>
                  <span className="font-mono text-[11px] text-foreground tracking-wide font-medium">{spec.value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Blueprint Image 1 */}
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-8 relative rounded-xl border border-border/50 bg-card/70 overflow-hidden group"
          >
            <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
              <span className="font-mono text-[10px] text-muted-foreground tracking-[0.12em] uppercase bg-background/80 backdrop-blur-sm px-2 py-1 rounded border border-border/30">
                Fig 1. Robotic Arm
              </span>
            </div>
            <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
              <span className="font-mono text-[10px] text-emerald-700 dark:text-emerald-400 tracking-[0.12em] uppercase bg-background/80 backdrop-blur-sm px-2 py-1 rounded border border-emerald-700/20 dark:border-emerald-500/20">
                Top View
              </span>
            </div>
            <img
              src="/images/robot-arm.png"
              alt="Robotic arm blueprint"
              className="w-full h-full object-cover opacity-90 dark:opacity-80 transition-opacity"
              loading="lazy"
            />
            {/* Blueprint measurement ticks overlay */}
            <div className="absolute bottom-0 left-0 right-0 h-6 bg-background/60 backdrop-blur-sm border-t border-border/30 flex items-center justify-between px-4">
              <span className="font-mono text-[9px] text-muted-foreground tracking-wider">0mm</span>
              <span className="font-mono text-[9px] text-muted-foreground tracking-wider">1200mm</span>
            </div>
          </motion.div>
        </div>

        {/* Second Row — Edge Network + Governance */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative rounded-xl border border-border/50 bg-card/70 overflow-hidden"
          >
            <div className="absolute top-3 left-3 z-10">
              <span className="font-mono text-[10px] text-muted-foreground tracking-[0.12em] uppercase bg-background/80 backdrop-blur-sm px-2 py-1 rounded border border-border/30">
                Fig 2. Edge Network Topology
              </span>
            </div>
            <img
              src="/images/edge-network.png"
              alt="Edge network topology"
              className="w-full h-64 object-cover opacity-90 dark:opacity-80"
              loading="lazy"
            />
            <div className="absolute bottom-0 left-0 right-0 h-6 bg-background/60 backdrop-blur-sm border-t border-border/30 flex items-center justify-center">
              <span className="font-mono text-[9px] text-muted-foreground tracking-wider">6 Nodes · Mesh-Connected</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative rounded-xl border border-border/50 bg-card/70 overflow-hidden"
          >
            <div className="absolute top-3 left-3 z-10">
              <span className="font-mono text-[10px] text-muted-foreground tracking-[0.12em] uppercase bg-background/80 backdrop-blur-sm px-2 py-1 rounded border border-border/30">
                Fig 3. Governance Flow
              </span>
            </div>
            <img
              src="/images/governance-flow.png"
              alt="Governance flow diagram"
              className="w-full h-64 object-cover opacity-90 dark:opacity-80"
              loading="lazy"
            />
            <div className="absolute bottom-0 left-0 right-0 h-6 bg-background/60 backdrop-blur-sm border-t border-border/30 flex items-center justify-center">
              <span className="font-mono text-[9px] text-muted-foreground tracking-wider">6-Article Validation Gate</span>
            </div>
          </motion.div>
        </div>

        {/* Third Row — Security Device Full Width */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative rounded-xl border border-border/50 bg-card/70 overflow-hidden"
        >
          <div className="absolute top-3 left-3 z-10">
            <span className="font-mono text-[10px] text-muted-foreground tracking-[0.12em] uppercase bg-background/80 backdrop-blur-sm px-2 py-1 rounded border border-border/30">
              Fig 4. Security Device Assembly
            </span>
          </div>
          <div className="absolute top-3 right-3 z-10">
            <span className="font-mono text-[10px] text-emerald-700 dark:text-emerald-400 tracking-[0.12em] uppercase bg-background/80 backdrop-blur-sm px-2 py-1 rounded border border-emerald-700/20 dark:border-emerald-500/20">
              Side View
            </span>
          </div>
          <img
            src="/images/security-device.png"
            alt="Security device blueprint"
            className="w-full h-72 object-cover opacity-90 dark:opacity-80"
            loading="lazy"
          />
          <div className="absolute bottom-0 left-0 right-0 h-6 bg-background/60 backdrop-blur-sm border-t border-border/30 flex items-center justify-between px-4">
            <span className="font-mono text-[9px] text-muted-foreground tracking-wider">Sensor Array</span>
            <span className="font-mono text-[9px] text-muted-foreground tracking-wider">Camera Module</span>
            <span className="font-mono text-[9px] text-muted-foreground tracking-wider">Mounting Bracket</span>
          </div>
        </motion.div>

        {/* Fourth Row — System Architecture + Microcontroller */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative rounded-xl border border-border/50 bg-card/70 overflow-hidden"
          >
            <div className="absolute top-3 left-3 z-10">
              <span className="font-mono text-[10px] text-muted-foreground tracking-[0.12em] uppercase bg-background/80 backdrop-blur-sm px-2 py-1 rounded border border-border/30">
                Fig 5. System Architecture
              </span>
            </div>
            <img
              src="/images/system-architecture.png"
              alt="System architecture blueprint"
              className="w-full h-64 object-cover opacity-90 dark:opacity-80"
              loading="lazy"
            />
            <div className="absolute bottom-0 left-0 right-0 h-6 bg-background/60 backdrop-blur-sm border-t border-border/30 flex items-center justify-center">
              <span className="font-mono text-[9px] text-muted-foreground tracking-wider">Gateway · Nodes · Mesh Topology</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative rounded-xl border border-border/50 bg-card/70 overflow-hidden"
          >
            <div className="absolute top-3 left-3 z-10">
              <span className="font-mono text-[10px] text-muted-foreground tracking-[0.12em] uppercase bg-background/80 backdrop-blur-sm px-2 py-1 rounded border border-border/30">
                Fig 6. Microcontroller Board
              </span>
            </div>
            <img
              src="/images/microcontroller-board.png"
              alt="Microcontroller board blueprint"
              className="w-full h-64 object-cover opacity-90 dark:opacity-80"
              loading="lazy"
            />
            <div className="absolute bottom-0 left-0 right-0 h-6 bg-background/60 backdrop-blur-sm border-t border-border/30 flex items-center justify-center">
              <span className="font-mono text-[9px] text-muted-foreground tracking-wider">Processor · Sensors · I/O Pins</span>
            </div>
          </motion.div>
        </div>

        {/* Fifth Row — Execution Pipeline Full Width */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative rounded-xl border border-border/50 bg-card/70 overflow-hidden mt-6"
        >
          <div className="absolute top-3 left-3 z-10">
            <span className="font-mono text-[10px] text-muted-foreground tracking-[0.12em] uppercase bg-background/80 backdrop-blur-sm px-2 py-1 rounded border border-border/30">
              Fig 7. Execution Pipeline
            </span>
          </div>
          <div className="absolute top-3 right-3 z-10">
            <span className="font-mono text-[10px] text-emerald-700 dark:text-emerald-400 tracking-[0.12em] uppercase bg-background/80 backdrop-blur-sm px-2 py-1 rounded border border-emerald-700/20 dark:border-emerald-500/20">
              Flow Diagram
            </span>
          </div>
          <img
            src="/images/execution-pipeline.png"
            alt="Execution pipeline blueprint"
            className="w-full h-64 object-cover opacity-90 dark:opacity-80"
            loading="lazy"
          />
          <div className="absolute bottom-0 left-0 right-0 h-6 bg-background/60 backdrop-blur-sm border-t border-border/30 flex items-center justify-between px-4">
            <span className="font-mono text-[9px] text-muted-foreground tracking-wider">Parse</span>
            <span className="font-mono text-[9px] text-muted-foreground tracking-wider">Govern</span>
            <span className="font-mono text-[9px] text-muted-foreground tracking-wider">Simulate</span>
            <span className="font-mono text-[9px] text-muted-foreground tracking-wider">Execute</span>
            <span className="font-mono text-[9px] text-muted-foreground tracking-wider">Audit</span>
          </div>
        </motion.div>
      </section>

      {/* ── Divider ──────────────────────────────────────────────────────── */}
      <div className="px-6 max-w-4xl mx-auto w-full">
        <div className="border-t border-border/50" />
      </div>

      {/* ── Feature grid ─────────────────────────────────────────────────── */}
      <section className="px-6 py-14 max-w-4xl mx-auto w-full">
        <p className="text-center font-mono text-[10px] text-muted-foreground tracking-[0.2em] uppercase mb-10">
          Command Architecture
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={CARD_VARIANTS}
              className="rounded-xl border border-border/50 bg-card/70 p-6 hover:border-emerald-700/30 dark:hover:border-emerald-500/30 hover:bg-card hover:shadow-sm transition-all hover-lift"
            >
              <div className="mb-4 w-9 h-9 rounded-lg bg-emerald-700/10 dark:bg-emerald-500/10 border border-emerald-700/20 dark:border-emerald-500/20 flex items-center justify-center">
                <Icon className="h-4.5 w-4.5 text-emerald-700 dark:text-emerald-400" />
              </div>
              <p className="font-display font-semibold text-sm text-foreground mb-1.5 leading-snug">{title}</p>
              <p className="text-muted-foreground text-xs leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Provenance strip ─────────────────────────────────────────────── */}
      <div className="px-6 pb-6 max-w-4xl mx-auto w-full">
        <div className="border border-border/30 rounded-lg px-5 py-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
          {[
            "Governed AI command bridge",
            "Six-article governance gate",
            "Simulator-first control plane",
            "Hardware execution gated",
            "Audit-secured command history",
          ].map((item, i) => (
            <span key={i} className="font-mono text-[10px] text-muted-foreground tracking-[0.12em] uppercase flex items-center gap-2">
              {i > 0 && <span className="text-border">·</span>}
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ── Footer ───────────────────────────────────────────────────────── */}
      <footer className="border-t border-border/40 px-6 py-4 text-center">
        <p className="font-mono text-[10px] text-muted-foreground tracking-[0.15em] uppercase">
          SceptreSpan · Governed AI command bridge · Simulator-first · Audit-secured · Hardware-gated
        </p>
      </footer>
    </div>
  );
}
