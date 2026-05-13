import { Shield, Cpu, Activity, Lock, Eye, Zap, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/lib/theme";
import { motion } from "framer-motion";

interface Props {
  onLogin: () => void;
  onGuestLogin?: () => Promise<void>;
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

export default function AuthGate({ onLogin, onGuestLogin, isLoading }: Props) {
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
          <span className="font-mono text-[10px] text-muted-foreground/50 tracking-[0.2em] uppercase hidden sm:block">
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
      <main className="hero-grain flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">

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
          <p className="text-muted-foreground/50 text-xs font-mono tracking-wide">
            Secure account access · Operator-scoped workspace
          </p>

          {onGuestLogin && (
            <>
              <div className="flex items-center gap-3 w-full max-w-xs">
                <div className="flex-1 border-t border-border/40" />
                <span className="text-[10px] font-mono text-muted-foreground/40 uppercase tracking-widest">or</span>
                <div className="flex-1 border-t border-border/40" />
              </div>
              <Button
                size="default"
                variant="outline"
                onClick={onGuestLogin}
                disabled={isLoading}
                className="border-border/50 text-muted-foreground hover:text-foreground hover:border-border font-mono text-sm px-8 gap-2"
              >
                Continue as Guest
              </Button>
              <p className="text-[10px] font-mono text-muted-foreground/35 text-center max-w-xs leading-relaxed">
                Full feature access · No account required · Session ends on close
              </p>
            </>
          )}
        </motion.div>
      </main>

      {/* ── Divider ──────────────────────────────────────────────────────── */}
      <div className="px-6 max-w-4xl mx-auto w-full">
        <div className="border-t border-border/50" />
      </div>

      {/* ── Feature grid ─────────────────────────────────────────────────── */}
      <section className="px-6 py-14 max-w-4xl mx-auto w-full">
        <p className="text-center font-mono text-[10px] text-muted-foreground/40 tracking-[0.2em] uppercase mb-10">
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
              className="rounded-xl border border-border/50 bg-card/70 p-6 hover:border-emerald-700/30 dark:hover:border-emerald-500/30 hover:bg-card transition-all"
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
            <span key={i} className="font-mono text-[10px] text-muted-foreground/40 tracking-[0.12em] uppercase flex items-center gap-2">
              {i > 0 && <span className="text-border/80">·</span>}
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ── Footer ───────────────────────────────────────────────────────── */}
      <footer className="border-t border-border/40 px-6 py-4 text-center">
        <p className="font-mono text-[10px] text-muted-foreground/30 tracking-[0.15em] uppercase">
          SceptreSpan · Governed AI command bridge · Simulator-first · Audit-secured · Hardware-gated
        </p>
      </footer>
    </div>
  );
}
