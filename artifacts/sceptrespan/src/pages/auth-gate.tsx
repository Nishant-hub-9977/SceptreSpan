import { Shield, Cpu, Activity, Lock, Eye, Zap, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/lib/theme";

interface Props {
  onLogin: () => void;
  isLoading?: boolean;
}

const FEATURES = [
  {
    icon: Shield,
    title: "6-Article Governance Gate",
    desc: "Every command passes Identity, Authority, Time, Results, Errors, and Boundaries checks before execution.",
  },
  {
    icon: Cpu,
    title: "Dual AI Parser",
    desc: "Gemini-powered NLP with deterministic mock fallback — parse natural language into typed device commands.",
  },
  {
    icon: Activity,
    title: "Virtual Device Simulator",
    desc: "Six fully-simulated edge devices — Arduino, ESP32, Raspberry Pi, servo, sensors, and security camera.",
  },
  {
    icon: Eye,
    title: "Immutable Audit Trail",
    desc: "Every command decision is logged with logical timestamps, article verdicts, and simulator state diffs.",
  },
  {
    icon: Lock,
    title: "Zero Real Hardware",
    desc: "Hardware trust boundary enforced by governance gate — no physical actuators are ever reached.",
  },
  {
    icon: Zap,
    title: "Operator-Scoped Sessions",
    desc: "Session state is isolated per authenticated operator, persisted in PostgreSQL with token rotation.",
  },
];

export default function AuthGate({ onLogin, isLoading }: Props) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Top bar */}
      <header className="border-b border-border/40 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
            <Shield className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
          </div>
          <span className="font-mono text-sm font-semibold tracking-widest text-foreground uppercase">
            SceptreSpan
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] text-muted-foreground/60 tracking-widest uppercase hidden sm:block">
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

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-16 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/8 px-4 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400 tracking-widest uppercase">
            Edge · Robotics · Security Ops
          </span>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 leading-tight text-foreground">
          Command your edge —{" "}
          <span className="text-emerald-500 dark:text-emerald-400">govern every action</span>
        </h1>

        <p className="max-w-xl text-muted-foreground text-base leading-relaxed mb-10">
          SceptreSpan translates natural language into typed device commands,
          runs each through a six-article governance gate, and simulates the
          outcome — with a full audit trail. No real hardware. No guessing.
        </p>

        <Button
          size="lg"
          disabled={isLoading}
          onClick={onLogin}
          className="bg-emerald-500 hover:bg-emerald-400 text-black font-semibold px-8 py-3 rounded-lg text-sm tracking-wide transition-all"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="h-3.5 w-3.5 rounded-full border-2 border-black/30 border-t-black animate-spin" />
              Connecting…
            </span>
          ) : (
            "Log in to continue"
          )}
        </Button>

        <p className="mt-4 text-muted-foreground/60 text-xs font-mono">
          Authenticated via OIDC · No passwords stored
        </p>
      </main>

      {/* Feature grid */}
      <section className="px-6 pb-16 max-w-4xl mx-auto w-full">
        <p className="text-center font-mono text-[10px] text-muted-foreground/50 tracking-widest uppercase mb-8">
          Platform capabilities
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-xl border border-border/50 bg-card/60 p-5 hover:border-emerald-500/30 hover:bg-card transition-all"
            >
              <div className="mb-3 w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <Icon className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              </div>
              <p className="font-semibold text-sm text-foreground mb-1">{title}</p>
              <p className="text-muted-foreground text-xs leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 px-6 py-4 text-center">
        <p className="font-mono text-[10px] text-muted-foreground/40 tracking-widest uppercase">
          SceptreSpan · Hackathon Auth Demo · No real hardware · No real commands
        </p>
      </footer>
    </div>
  );
}
