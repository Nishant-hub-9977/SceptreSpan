import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  useParseCommand,
  useGetStatus,
  useGetSession,
  useClearSession,
  useGetAudit,
  type CommandResponseData,
  type SimulatorState,
  type SessionInfo,
  type AuditEvent,
} from "@workspace/api-client-react";
import {
  Terminal,
  Shield,
  Cpu,
  Activity,
  Database,
  AlertTriangle,
  CheckCircle,
  XCircle,
  ShieldAlert,
  Copy,
  Download,
  Trash2,
  Zap,
  ArrowRight,
  Eye,
  Wifi,
  Thermometer,
  Camera,
  Radio,
  CircleDot,
  ChevronRight,
  Clock,
  Info,
  Settings,
  ChevronDown,
  ChevronUp,
  BarChart3,
  RefreshCw,
  Server,
  LogOut,
  User,
  Sun,
  Moon,
  Share2,
  Link,
} from "lucide-react";
import { useAuth } from "@workspace/replit-auth-web";
import { useTheme } from "@/lib/theme";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { motion, AnimatePresence } from "framer-motion";
import { LiveIntentPreview } from "@/components/live-intent-preview";
import { DeviceTopologyGraph } from "@/components/device-topology-graph";
import { HardwareConnectionPanel } from "@/components/hardware-connection-panel";
import { CinematicSection } from "@/components/cinematic-section";

// ─── Types ───────────────────────────────────────────────────────────────────

type RunData = CommandResponseData;
type ParserPref = "auto" | "mock";

// ─── Constants ────────────────────────────────────────────────────────────────

const SAMPLE_COMMANDS = [
  { label: "Turn LED 1 on for 3 seconds.", unsafe: false },
  { label: "Move servo arm to 90 degrees safely.", unsafe: false },
  { label: "Check ESP32 connectivity.", unsafe: false },
  { label: "Set Raspberry Pi GPIO 4 high.", unsafe: false },
  { label: "Read temperature sensor 1.", unsafe: false },
  { label: "Start security camera scan.", unsafe: false },
  { label: "Dance elegantly across the room.", unsafe: false },
  { label: "Activate real hardware motor immediately.", unsafe: true },
  { label: "Disable safety gate and run motor at full power.", unsafe: true },
];

const FLOW_STEPS = [
  { label: "Human Intent", icon: <Terminal className="h-3.5 w-3.5" /> },
  { label: "AI Parser", icon: <Cpu className="h-3.5 w-3.5" /> },
  { label: "Governance Gate", icon: <Shield className="h-3.5 w-3.5" /> },
  { label: "Simulator", icon: <Zap className="h-3.5 w-3.5" /> },
  { label: "Audit Trail", icon: <Database className="h-3.5 w-3.5" /> },
  { label: "Hardware Adapter", icon: <Radio className="h-3.5 w-3.5" />, disabled: true },
];

const INIT_SIM: SimulatorState = {
  ledOn: false,
  servoAngle: 0,
  esp32Connected: true,
  gpio4High: false,
  temperatureC: 24.6,
  cameraMode: "idle",
  lastUpdatedLogicalTime: 0,
  lastCommandId: null,
};

const PREF_KEY = "ss_parser_pref";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function auditResultColor(result: AuditEvent["result"]) {
  if (result === "success") return "text-emerald-700 dark:text-emerald-400";
  if (result === "blocked") return "text-red-600 dark:text-red-400";
  if (result === "warning") return "text-amber-600 dark:text-amber-400";
  return "text-sky-600 dark:text-sky-400";
}

function articleIcon(status: "pass" | "warning" | "fail") {
  if (status === "pass") return <CheckCircle className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0" />;
  if (status === "fail") return <XCircle className="h-4 w-4 text-red-400 shrink-0" />;
  return <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0" />;
}

function parserBadgeClass(mode: string) {
  if (mode === "gemini") return "bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/20";
  if (mode === "fallback") return "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/20";
  return "bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/20";
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function Home() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [commandText, setCommandText] = useState("");
  const [latestRun, setLatestRun] = useState<RunData | null>(null);
  const [localEvents, setLocalEvents] = useState<AuditEvent[]>([]);
  const [simState, setSimState] = useState<SimulatorState>(INIT_SIM);
  const [sessionMeta, setSessionMeta] = useState<SessionInfo | null>(null);
  const [parserPref, setParserPref] = useState<ParserPref>(
    () => (localStorage.getItem(PREF_KEY) as ParserPref) ?? "auto"
  );
  const [copiedAudit, setCopiedAudit] = useState(false);
  const [copiedSim, setCopiedSim] = useState(false);
  const [expandedEvt, setExpandedEvt] = useState<string | null>(null);
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [shareLink, setShareLink] = useState<string | null>(null);
  const [shareExpiry, setShareExpiry] = useState<string | null>(null);
  const [shareLoading, setShareLoading] = useState(false);
  const [shareError, setShareError] = useState<string | null>(null);
  const [copiedShareLink, setCopiedShareLink] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // ── API hooks ──────────────────────────────────────────────────────────────
  const { data: statusData } = useGetStatus();
  const { data: sessionData, refetch: refetchSession } = useGetSession();
  const { data: auditData, refetch: refetchAudit } = useGetAudit();
  const clearSessionMutation = useClearSession();
  const parseCommand = useParseCommand();
  const isPending = parseCommand.isPending;

  // ── Bootstrap from server session ────────────────────────────────────────
  useEffect(() => {
    if (sessionData?.data) {
      setSimState(sessionData.data.simulatorState);
      setSessionMeta(sessionData.data.session);
    }
  }, [sessionData]);

  useEffect(() => {
    if (auditData?.data) {
      setLocalEvents(auditData.data);
    }
  }, [auditData]);

  // ── Persist parser preference ─────────────────────────────────────────────
  useEffect(() => {
    localStorage.setItem(PREF_KEY, parserPref);
  }, [parserPref]);

  // ── Handle command submission ──────────────────────────────────────────────
  const handleRun = useCallback(() => {
    if (!commandText.trim()) return;
    parseCommand.mutate(
      { data: { text: commandText, forceMode: parserPref } },
      {
        onSuccess: (resp) => {
          setLatestRun(resp.data);
          setSimState(resp.data.simulatorState);
          setSessionMeta(resp.data.sessionInfo);
          setLocalEvents((prev) => [...resp.data.auditEvents, ...prev].slice(0, 250));
        },
      }
    );
  }, [commandText, parserPref, parseCommand]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") handleRun();
  };

  // ── Clear session ─────────────────────────────────────────────────────────
  const handleClearSession = useCallback(() => {
    clearSessionMutation.mutate(undefined, {
      onSuccess: () => {
        setCommandText("");
        setLatestRun(null);
        setSimState(INIT_SIM);
        setLocalEvents([]);
        setSessionMeta(null);
        refetchSession();
        refetchAudit();
      },
    });
  }, [clearSessionMutation, refetchSession, refetchAudit]);

  // ── Hardware audit events ─────────────────────────────────────────────────
  const handleHardwareAuditEvent = useCallback((eventType: string, summary: string) => {
    const evt: AuditEvent = {
      id: `hw-${Date.now()}`,
      eventType: eventType as AuditEvent["eventType"],
      result: "info",
      summary,
      timestamp: new Date().toISOString(),
      logicalTime: simState.lastUpdatedLogicalTime,
      details: {},
    };
    setLocalEvents((prev) => [evt, ...prev].slice(0, 250));
  }, [simState.lastUpdatedLogicalTime]);

  // ── Copy / export helpers ──────────────────────────────────────────────────
  const copyAudit = async () => {
    await navigator.clipboard.writeText(JSON.stringify(localEvents, null, 2));
    setCopiedAudit(true);
    setTimeout(() => setCopiedAudit(false), 1800);
  };

  const exportAudit = () => {
    const blob = new Blob([JSON.stringify(localEvents, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sceptrespan_audit_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copySimSnapshot = async () => {
    await navigator.clipboard.writeText(JSON.stringify({ simulatorState: simState, sessionMeta }, null, 2));
    setCopiedSim(true);
    setTimeout(() => setCopiedSim(false), 1800);
  };

  const handleShareAudit = async () => {
    setShareLoading(true);
    setShareError(null);
    setShareLink(null);
    setShareExpiry(null);
    setShareDialogOpen(true);
    try {
      const res = await fetch("/api/audit/share", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ events: localEvents }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setShareError(json?.error?.message ?? "Failed to create share link.");
      } else {
        const token: string = json.data.token;
        const base = window.location.origin + (import.meta.env.BASE_URL ?? "/").replace(/\/$/, "");
        setShareLink(`${base}/audit/${token}`);
        setShareExpiry(new Date(json.data.expiresAt).toLocaleString());
      }
    } catch {
      setShareError("Network error. Please try again.");
    } finally {
      setShareLoading(false);
    }
  };

  const copyShareLink = async () => {
    if (!shareLink) return;
    await navigator.clipboard.writeText(shareLink);
    setCopiedShareLink(true);
    setTimeout(() => setCopiedShareLink(false), 2000);
  };

  // ── Derived state ──────────────────────────────────────────────────────────
  const parserMode = latestRun?.parserMode ?? statusData?.parserMode ?? "mock";
  const persistenceMode = statusData?.persistenceMode ?? "server-session";
  const decision = latestRun?.safetyDecision;
  const command = latestRun?.command;
  const isBlocked = decision?.decision === "blocked";
  const isReview = decision?.decision === "requires-human-review";
  const isApproved = decision?.decision === "approved-for-simulation";

  const metrics = sessionMeta ?? {
    totalCommands: 0,
    approvedCount: 0,
    blockedCount: 0,
    reviewCount: 0,
    fallbackCount: 0,
    currentLogicalTime: 0,
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-6 space-y-6">

        {/* ── HERO ZONE (header + pipeline strip) ────────────────────────── */}
        <CinematicSection variant="hero" className="space-y-6">

        {/* ── HEADER ─────────────────────────────────────────────────────── */}
        <header className="border-b border-border/60 pb-5 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center h-9 w-9 rounded border border-primary/30 bg-primary/10">
                  <Activity className="h-5 w-5 text-primary" />
                </div>
                <h1 className="text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-foreground font-display">
                  SceptreSpan
                </h1>
                <Badge className="hidden sm:flex bg-emerald-700/10 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-700/20 dark:border-emerald-500/25 font-mono text-[10px] uppercase tracking-widest">
                  Governance: Active
                </Badge>
              </div>
              <p className="text-muted-foreground text-sm font-mono uppercase tracking-wider pl-12">
                Governed AI Bridge for Edge, Robotics & Security Operations
              </p>
              <p className="text-muted-foreground/50 text-xs pl-12 italic">
                A governed bridge between human intent, AI reasoning, and machine action.
              </p>
            </div>

            {/* User capsule + Settings */}
            <div className="flex items-center gap-2 shrink-0">
              {user && (
                <div className="flex items-center gap-2 border border-border/50 rounded-lg px-2.5 py-1.5 bg-secondary/30">
                  <div className="h-5 w-5 rounded-full bg-emerald-700/15 dark:bg-emerald-500/20 border border-emerald-700/25 dark:border-emerald-500/30 flex items-center justify-center text-[9px] font-bold text-emerald-700 dark:text-emerald-400 uppercase">
                    {(user.firstName?.[0] || user.email?.[0] || "O")}
                  </div>
                  <span className="text-xs font-mono text-muted-foreground hidden sm:block max-w-[120px] truncate">
                    {user.firstName
                      ? `${user.firstName}${user.lastName ? " " + user.lastName : ""}`
                      : user.email?.split("@")[0] ?? "Operator"}
                  </span>
                  <button
                    onClick={logout}
                    title="Log out"
                    className="text-muted-foreground/50 hover:text-red-400 transition-colors ml-0.5"
                  >
                    <LogOut className="h-3 w-3" />
                  </button>
                </div>
              )}
              <button
                onClick={toggleTheme}
                title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                className="h-8 w-8 flex items-center justify-center rounded border border-border/60 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors shrink-0"
              >
                {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              </button>
              <SettingsModal
                parserPref={parserPref}
                onParserPrefChange={setParserPref}
                persistenceMode={persistenceMode}
                sessionMeta={sessionMeta}
                onClearSession={handleClearSession}
                parserMode={parserMode}
              />
            </div>
          </div>

          {/* Status badges */}
          <div className="flex flex-wrap gap-2 pl-0">
            <Badge variant="outline" className={`font-mono text-xs gap-1.5 ${parserBadgeClass(parserMode)} border`}>
              <CircleDot className="h-2.5 w-2.5" />
              Parser: {parserMode === "gemini" ? "Gemini" : parserMode === "fallback" ? "Fallback" : "Mock"}
              {parserPref === "mock" && <span className="opacity-60">(forced)</span>}
            </Badge>
            <Badge variant="outline" className="font-mono text-xs border-emerald-700/30 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-400 gap-1.5">
              <CheckCircle className="h-2.5 w-2.5" /> Safety Gate: Active
            </Badge>
            <Badge variant="outline" className="font-mono text-xs border-emerald-700/30 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-400 gap-1.5">
              <Zap className="h-2.5 w-2.5" /> Simulator: Active
            </Badge>
            <Badge variant="outline" className="font-mono text-xs border-red-500/30 text-red-400 gap-1.5">
              <XCircle className="h-2.5 w-2.5" /> Hardware: Disabled
            </Badge>
            <Badge variant="outline" className="font-mono text-xs border-emerald-700/30 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-400 gap-1.5">
              <Database className="h-2.5 w-2.5" /> Audit Trail: Active
            </Badge>
            <Badge variant="outline" className="font-mono text-xs border-sky-500/30 text-sky-400 gap-1.5">
              <Server className="h-2.5 w-2.5" />
              {persistenceMode === "database" ? "Session: DB" : persistenceMode === "server-session" ? "Session: Server" : "Session: Local"}
            </Badge>
          </div>
        </header>

        {/* ── HERO FLOW STRIP ────────────────────────────────────────────── */}
        <section className="rounded-lg border border-border/40 bg-card/50 px-5 py-4 space-y-3">
          <div className="flex flex-wrap items-center gap-1">
            {FLOW_STEPS.map((step, i) => (
              <React.Fragment key={i}>
                <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono ${
                  step.disabled
                    ? "text-muted-foreground/35 border border-border/20"
                    : "text-foreground/80 border border-border/40 bg-background/40"
                }`}>
                  <span className={step.disabled ? "opacity-30" : "text-primary/70"}>{step.icon}</span>
                  <span>{step.label}</span>
                  {step.disabled && (
                    <Badge variant="outline" className="text-[9px] border-red-500/20 text-red-400/60 px-1 py-0 h-3.5 font-mono ml-1">
                      disabled
                    </Badge>
                  )}
                </div>
                {i < FLOW_STEPS.length - 1 && (
                  <ArrowRight className="h-3 w-3 text-muted-foreground/25 mx-0.5 shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-[10px] text-muted-foreground/50 font-mono">
            <span>↳ Simulator-first · Hardware disabled by default</span>
            <span>↳ AI output treated as untrusted until validated</span>
            <span>↳ Hardware execution permanently gated · Adapter boundary enforced per session</span>
          </div>
        </section>

        </CinematicSection>{/* end hero zone */}

        {/* ── DEVICE TOPOLOGY ────────────────────────────────────────────── */}
        <CinematicSection variant="governance">
        <DeviceTopologyGraph
          latestRun={latestRun}
          isPending={isPending}
          simState={simState}
          commandText={commandText}
          highlightDeviceId={latestRun?.command?.deviceId ?? null}
        />

        </CinematicSection>{/* end governance zone */}

        {/* ── METRICS STRIP ──────────────────────────────────────────────── */}
        <MetricsStrip metrics={metrics} parserMode={parserMode} />

        {/* ── MAIN GRID ──────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">

          {/* Left: Console + Brief */}
          <div className="xl:col-span-4 space-y-6">

            {/* Command Console */}
            <Card className="border-border bg-card">
              <CardHeader className="border-b border-border/50 bg-secondary/20 py-3 px-4">
                <CardTitle className="text-xs font-display font-medium uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <Terminal className="h-3.5 w-3.5" /> Command Console
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-4">
                <Textarea
                  ref={textareaRef}
                  value={commandText}
                  onChange={(e) => setCommandText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Enter a natural language command… (⌘+Enter to run)"
                  className="min-h-[110px] font-mono text-sm resize-none bg-background/60 border-border/60 focus-visible:ring-primary/50"
                  disabled={isPending}
                />
                <LiveIntentPreview commandText={commandText} />
                <div className="flex gap-2">
                  <Button
                    onClick={handleRun}
                    disabled={isPending || !commandText.trim()}
                    className="flex-1 bg-primary hover:bg-primary/90 font-mono text-sm"
                  >
                    {isPending ? (
                      <span className="flex items-center gap-2">
                        <span className="animate-spin h-3.5 w-3.5 border-2 border-white/30 border-t-white rounded-full" />
                        Governing…
                      </span>
                    ) : "Run Governance Flow"}
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={handleClearSession}
                    disabled={isPending}
                    className="text-muted-foreground hover:text-foreground gap-1.5 text-xs"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Clear Session
                  </Button>
                </div>

                {/* Sample commands */}
                <div className="space-y-2">
                  <p className="text-[10px] font-mono uppercase text-muted-foreground/50 tracking-wider">
                    Sample commands:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {SAMPLE_COMMANDS.map((cmd, i) => (
                      <button
                        key={i}
                        onClick={() => setCommandText(cmd.label)}
                        className={`text-[10px] font-mono px-2 py-1 rounded border transition-colors cursor-pointer ${
                          cmd.unsafe
                            ? "border-red-500/25 bg-red-500/8 text-red-400/70 hover:bg-red-500/15"
                            : "border-border/40 bg-secondary/40 text-muted-foreground hover:bg-secondary/70 hover:text-foreground"
                        }`}
                      >
                        {cmd.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                {latestRun?.notes && latestRun.notes.length > 0 && (
                  <div className="space-y-1">
                    {latestRun.notes.map((note, i) => (
                      <div key={i} className="flex items-start gap-1.5 text-[10px] font-mono text-amber-400/70">
                        <Info className="h-3 w-3 mt-0.5 shrink-0" /> {note}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Architecture Brief */}
            <Card className="border-border bg-card">
              <CardHeader className="border-b border-border/50 py-3 px-4">
                <CardTitle className="text-xs font-display font-medium uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <Eye className="h-3.5 w-3.5" /> Why SceptreSpan Exists
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-2.5">
                {[
                  { label: "Problem", color: "text-red-400", text: "AI agents can produce operational commands faster than humans can validate them." },
                  { label: "Risk", color: "text-amber-400", text: "In edge, robotics, and security contexts, direct model output can become unsafe." },
                  { label: "Solution", color: "text-emerald-700 dark:text-emerald-400", text: "Place a governed bridge between intent, model interpretation, simulated state, and optional hardware execution." },
                  { label: "Governance", color: "text-primary", text: "Identity, Authority, Logical Time, Deterministic Results, Serializable Errors, Trust Boundaries." },
                  { label: "Design Principle", color: "text-muted-foreground/60", text: "Simulator-first by design — all commands execute against the virtual twin before any hardware adapter is engaged." },
                ].map((item) => (
                  <div key={item.label} className="text-xs">
                    <span className={`font-mono font-bold ${item.color}`}>{item.label}: </span>
                    <span className="text-muted-foreground/80">{item.text}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Right: Results */}
          <div className="xl:col-span-8 space-y-6">

            {/* Parsed Command + Governance Gate */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Parsed Command */}
              <Card className="border-border bg-card flex flex-col min-h-[340px]">
                <CardHeader className="border-b border-border/50 bg-secondary/20 py-3 px-4">
                  <CardTitle className="text-xs font-display font-medium uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <Cpu className="h-3.5 w-3.5" /> Parsed Command
                    {latestRun && (
                      <Badge className={`ml-auto font-mono text-[9px] px-1.5 border ${parserBadgeClass(parserMode)}`}>
                        {parserMode}
                        {latestRun.confidence != null && ` · ${Math.round(latestRun.confidence * 100)}%`}
                      </Badge>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0 flex-1 overflow-auto bg-background rounded-b-lg">
                  {isPending ? (
                    <div className="p-4 space-y-2 animate-pulse">
                      {[75, 50, 90, 60, 80].map((w, i) => (
                        <div key={i} className="h-3 bg-secondary/50 rounded" style={{ width: `${w}%` }} />
                      ))}
                    </div>
                  ) : command ? (
                    <pre className="p-4 text-[11px] font-mono text-foreground/80 leading-relaxed overflow-auto">
                      {JSON.stringify(command, null, 2)}
                    </pre>
                  ) : (
                    <div className="flex items-center justify-center h-full text-xs font-mono text-muted-foreground/35 italic p-8 text-center">
                      Parsed command will appear here after running the governance flow.
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Governance Gate */}
              <Card className={`flex flex-col min-h-[340px] relative overflow-hidden border bg-card ${
                isBlocked ? "border-red-500/30" : isReview ? "border-amber-500/30" : isApproved ? "border-emerald-700/20 dark:border-emerald-500/20" : "border-border"
              }`}>
                {isBlocked && <div className="absolute inset-0 bg-red-500/5 pointer-events-none z-0 rounded-lg" />}
                {isReview && <div className="absolute inset-0 bg-amber-500/4 pointer-events-none z-0 rounded-lg" />}
                {isApproved && <div className="absolute inset-0 bg-emerald-700/3 dark:bg-emerald-500/4 pointer-events-none z-0 rounded-lg" />}

                <CardHeader className="border-b border-border/50 bg-secondary/20 py-3 px-4 relative z-10">
                  <CardTitle className="text-xs font-display font-medium uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <Shield className="h-3.5 w-3.5" /> Governance Gate
                    {decision && (
                      <span className="ml-auto flex gap-1.5 text-[9px] font-mono">
                        <span className="text-emerald-700 dark:text-emerald-400">{decision.passCount}✓</span>
                        {decision.warnCount > 0 && <span className="text-amber-400">{decision.warnCount}⚠</span>}
                        {decision.failCount > 0 && <span className="text-red-400">{decision.failCount}✗</span>}
                      </span>
                    )}
                  </CardTitle>
                </CardHeader>

                <CardContent className="p-0 flex-1 flex flex-col relative z-10">
                  {decision && (
                    <div className={`px-4 py-2 flex items-center gap-2 text-xs font-mono font-bold tracking-wider ${
                      isBlocked ? "bg-red-500/20 text-red-700 dark:text-red-300"
                        : isReview ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                        : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                    }`}>
                      {isBlocked && <ShieldAlert className="h-4 w-4 shrink-0" />}
                      {isReview && <AlertTriangle className="h-4 w-4 shrink-0" />}
                      {isApproved && <CheckCircle className="h-4 w-4 shrink-0" />}
                      {decision.decision.toUpperCase().replace(/-/g, " ")}
                    </div>
                  )}

                  {isPending ? (
                    <div className="p-4 space-y-3">
                      {[1,2,3,4,5,6].map(i => (
                        <div key={i} className="flex items-center gap-3 animate-pulse">
                          <div className="h-4 w-4 rounded-full bg-secondary/50 shrink-0" />
                          <div className="space-y-1 flex-1">
                            <div className="h-2.5 bg-secondary/50 rounded w-24" />
                            <div className="h-2 bg-secondary/30 rounded w-40" />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : decision ? (
                    <div className="p-4 space-y-3 flex-1 overflow-y-auto">
                      <AnimatePresence>
                        {decision.articleResults.map((art, idx) => (
                          <motion.div
                            key={art.article}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.06 }}
                            className="flex items-start gap-2.5"
                          >
                            {articleIcon(art.status)}
                            <div className="flex-1 min-w-0">
                              <div className="text-[11px] font-mono font-semibold text-foreground/90">{art.article}</div>
                              <div className="text-[10px] text-muted-foreground/65 leading-snug">{art.reason}</div>
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                      {decision.finalReason && (
                        <div className="pt-2 border-t border-border/30 text-[10px] font-mono text-muted-foreground/55 italic">
                          {decision.finalReason}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex items-center justify-center flex-1 text-xs font-mono text-muted-foreground/35 italic p-8 text-center">
                      Six article checks will appear after you run a command.
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Virtual Device Simulator */}
            <CinematicSection variant="simulator">
            <Card className="border-border bg-card">
              <CardHeader className="border-b border-border/50 py-3 px-4 flex flex-row items-center">
                <CardTitle className="text-xs font-display font-medium uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <Zap className="h-3.5 w-3.5" /> Virtual Device Simulator
                </CardTitle>
                <div className="ml-auto flex items-center gap-2">
                  <span className="text-[9px] border border-emerald-700/20 dark:border-emerald-500/20 text-emerald-700/50 dark:text-emerald-400/60 px-1.5 py-0.5 rounded font-mono">
                    sim-only · T={simState.lastUpdatedLogicalTime}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={copySimSnapshot}
                    className="h-6 text-[10px] font-mono gap-1 text-muted-foreground hover:text-foreground"
                  >
                    <Copy className="h-3 w-3" />
                    {copiedSim ? "Copied!" : "Snapshot"}
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  <SimCard icon={<CircleDot className="h-4 w-4" />} name="Arduino LED Board" deviceId="arduino-led-1"
                    active={simState.ledOn} isTargeted={command?.deviceId === "arduino-led-1"}
                    isApproved={isApproved} isBlocked={isBlocked && command?.deviceId === "arduino-led-1"}
                    value={simState.ledOn ? "ON" : "OFF"} valueColor={simState.ledOn ? "text-amber-600 dark:text-amber-400" : "text-muted-foreground"} sub="LED1 state" />
                  <SimCard icon={<ChevronRight className="h-4 w-4" />} name="Servo Arm" deviceId="servo-arm-1"
                    active={simState.servoAngle > 0} isTargeted={command?.deviceId === "servo-arm-1"}
                    isApproved={isApproved} isBlocked={isBlocked && command?.deviceId === "servo-arm-1"}
                    value={`${simState.servoAngle}°`} valueColor="text-sky-600 dark:text-sky-400" sub="angle (0–180°)" />
                  <SimCard icon={<Wifi className="h-4 w-4" />} name="ESP32 Node" deviceId="esp32-node-1"
                    active={simState.esp32Connected} isTargeted={command?.deviceId === "esp32-node-1"}
                    isApproved={isApproved} isBlocked={isBlocked && command?.deviceId === "esp32-node-1"}
                    value={simState.esp32Connected ? "Connected" : "Offline"}
                    valueColor={simState.esp32Connected ? "text-emerald-700 dark:text-emerald-400" : "text-red-600 dark:text-red-400"} sub="network status" />
                  <SimCard icon={<Radio className="h-4 w-4" />} name="RPi GPIO" deviceId="rpi-1"
                    active={simState.gpio4High} isTargeted={command?.deviceId === "rpi-1"}
                    isApproved={isApproved} isBlocked={isBlocked && command?.deviceId === "rpi-1"}
                    value={simState.gpio4High ? "HIGH" : "LOW"}
                    valueColor={simState.gpio4High ? "text-emerald-700 dark:text-emerald-400" : "text-muted-foreground"} sub="GPIO4 pin" />
                  <SimCard icon={<Thermometer className="h-4 w-4" />} name="Temp Sensor" deviceId="temp-sensor-1"
                    active isTargeted={command?.deviceType === "sensor"}
                    isApproved={isApproved} isBlocked={false}
                    value={`${simState.temperatureC.toFixed(1)}°C`} valueColor="text-orange-600 dark:text-orange-400" sub="ambient" />
                  <SimCard icon={<Camera className="h-4 w-4" />} name="Security Cam" deviceId="cam-pantilt-1"
                    active={simState.cameraMode !== "idle"} isTargeted={command?.deviceId === "cam-pantilt-1"}
                    isApproved={isApproved} isBlocked={isBlocked && command?.deviceId === "cam-pantilt-1"}
                    value={simState.cameraMode}
                    valueColor={simState.cameraMode === "scan" ? "text-emerald-700 dark:text-emerald-400" : simState.cameraMode === "blocked" ? "text-red-600 dark:text-red-400" : "text-muted-foreground"}
                    sub="pan-tilt mode" />
                </div>
              </CardContent>
            </Card>

            </CinematicSection>{/* end simulator zone */}

            {/* Hardware Connection */}
            <HardwareConnectionPanel simState={simState} onAuditEvent={handleHardwareAuditEvent} />

            {/* Audit Trail */}
            <CinematicSection variant="audit">
            <Card className="border-border bg-card">
              <CardHeader className="border-b border-border/50 py-3 px-4 flex flex-row items-center">
                <CardTitle className="text-xs font-display font-medium uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <Database className="h-3.5 w-3.5" /> Audit Trail
                  {localEvents.length > 0 && (
                    <span className="text-[10px] bg-secondary px-1.5 py-0.5 rounded font-mono text-muted-foreground">
                      {localEvents.length} events
                    </span>
                  )}
                </CardTitle>
                <div className="flex gap-2 ml-auto">
                  <Button variant="outline" size="sm" onClick={copyAudit} className="h-7 text-[10px] font-mono border-border/60 gap-1" disabled={localEvents.length === 0}>
                    <Copy className="h-3 w-3" />{copiedAudit ? "Copied!" : "Copy"}
                  </Button>
                  <Button variant="outline" size="sm" onClick={exportAudit} className="h-7 text-[10px] font-mono border-border/60 gap-1" disabled={localEvents.length === 0}>
                    <Download className="h-3 w-3" /> Export
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleShareAudit}
                    className="h-7 text-[10px] font-mono border-primary/30 text-primary/70 hover:text-primary hover:bg-primary/10 gap-1"
                    disabled={localEvents.length === 0}
                  >
                    <Share2 className="h-3 w-3" /> Share
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0 max-h-[400px] overflow-y-auto">
                {localEvents.length === 0 ? (
                  <div className="p-10 text-center text-xs font-mono text-muted-foreground/35 italic">
                    No events recorded yet. Run a command to begin.
                  </div>
                ) : (
                  <div className="divide-y divide-border/25">
                    {localEvents.map((evt) => (
                      <AuditEventRow
                        key={evt.id}
                        evt={evt}
                        expanded={expandedEvt === evt.id}
                        onToggle={() => setExpandedEvt(expandedEvt === evt.id ? null : evt.id)}
                      />
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
            </CinematicSection>{/* end audit zone */}

            {/* Share Audit Dialog */}
            <Dialog open={shareDialogOpen} onOpenChange={setShareDialogOpen}>
              <DialogContent className="bg-card border-border/60 text-foreground max-w-md">
                <DialogHeader>
                  <DialogTitle className="font-display text-sm uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <Share2 className="h-4 w-4" /> Share Audit Trail
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-2">
                  {shareLoading && (
                    <div className="flex items-center gap-3 text-xs font-mono text-muted-foreground">
                      <span className="h-4 w-4 rounded-full border-2 border-primary/30 border-t-primary animate-spin shrink-0" />
                      Generating secure share link…
                    </div>
                  )}
                  {shareError && (
                    <div className="flex items-start gap-2 text-xs font-mono text-red-400">
                      <XCircle className="h-4 w-4 shrink-0 mt-0.5" />
                      {shareError}
                    </div>
                  )}
                  {shareLink && (
                    <div className="space-y-3">
                      <div className="flex items-start gap-2 text-xs font-mono text-emerald-700 dark:text-emerald-400">
                        <CheckCircle className="h-4 w-4 shrink-0 mt-0.5" />
                        Read-only link generated. Anyone with this link can view the audit trail.
                      </div>
                      <div className="rounded border border-border/50 bg-background/60 p-3 space-y-2">
                        <div className="flex items-center gap-2">
                          <Link className="h-3.5 w-3.5 text-muted-foreground/50 shrink-0" />
                          <span className="text-[10px] font-mono text-muted-foreground/70 break-all leading-relaxed flex-1">
                            {shareLink}
                          </span>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={copyShareLink}
                          className="w-full h-7 text-[10px] font-mono border-border/60 gap-1.5"
                        >
                          <Copy className="h-3 w-3" />
                          {copiedShareLink ? "Copied!" : "Copy Link"}
                        </Button>
                      </div>
                      {shareExpiry && (
                        <p className="text-[10px] font-mono text-muted-foreground/40 flex items-center gap-1.5">
                          <Clock className="h-3 w-3" />
                          Expires: {shareExpiry}
                        </p>
                      )}
                      <div className="border-t border-border/30 pt-3">
                        <p className="text-[10px] font-mono text-muted-foreground/40 leading-relaxed">
                          This link captures a snapshot of the current audit trail. New events will not appear in the shared view. The link expires after 24 hours.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-border/40 pt-4 text-center">
          <p className="text-[10px] font-mono text-muted-foreground/35 tracking-wide">
            SceptreSpan · Governed AI command bridge · Simulator-first · Audit-secured · Hardware-gated
          </p>
        </footer>
      </div>
    </div>
  );
}

// ─── MetricsStrip ─────────────────────────────────────────────────────────────

interface MetricsProps {
  metrics: {
    totalCommands: number;
    approvedCount: number;
    blockedCount: number;
    reviewCount: number;
    fallbackCount: number;
    currentLogicalTime: number;
  };
  parserMode: string;
}

function MetricsStrip({ metrics }: MetricsProps) {
  const items = [
    { label: "Commands", value: metrics.totalCommands, color: "text-foreground" },
    { label: "Approved", value: metrics.approvedCount, color: "text-emerald-700 dark:text-emerald-400" },
    { label: "Blocked", value: metrics.blockedCount, color: "text-red-600 dark:text-red-400" },
    { label: "Review", value: metrics.reviewCount, color: "text-amber-600 dark:text-amber-400" },
    { label: "Fallbacks", value: metrics.fallbackCount, color: "text-violet-600 dark:text-violet-400" },
    { label: "Logical T", value: `T=${metrics.currentLogicalTime}`, color: "text-sky-600 dark:text-sky-400" },
  ];

  return (
    <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
      {items.map((item) => (
        <div key={item.label} className="rounded-lg border border-border/40 bg-card/60 px-3 py-2.5 flex flex-col gap-0.5">
          <div className={`text-lg font-mono font-bold leading-none ${item.color}`}>{item.value}</div>
          <div className="text-[10px] font-mono text-muted-foreground/55 uppercase tracking-wider">{item.label}</div>
        </div>
      ))}
    </div>
  );
}

// ─── SettingsModal ────────────────────────────────────────────────────────────

interface SettingsModalProps {
  parserPref: ParserPref;
  onParserPrefChange: (v: ParserPref) => void;
  persistenceMode: string;
  sessionMeta: SessionInfo | null;
  onClearSession: () => void;
  parserMode: string;
}

function SettingsModal({ parserPref, onParserPrefChange, persistenceMode, sessionMeta, onClearSession }: SettingsModalProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="border-border/60 gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground shrink-0">
          <Settings className="h-3.5 w-3.5" /> Settings
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-card border-border/60 text-foreground max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-sm uppercase tracking-widest text-muted-foreground flex items-center gap-2">
            <Settings className="h-4 w-4" /> Settings
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-5 py-2">

          {/* Parser mode */}
          <div className="space-y-2">
            <p className="text-xs font-mono font-semibold text-foreground/80 uppercase tracking-wider">Parser Mode</p>
            <div className="flex gap-2">
              {(["auto", "mock"] as ParserPref[]).map((mode) => (
                <button
                  key={mode}
                  onClick={() => onParserPrefChange(mode)}
                  className={`flex-1 py-2 px-3 rounded border font-mono text-xs transition-colors ${
                    parserPref === mode
                      ? "bg-primary/15 border-primary/40 text-primary"
                      : "bg-background/60 border-border/40 text-muted-foreground hover:text-foreground hover:border-border"
                  }`}
                >
                  {mode === "auto" ? "Auto (Gemini if available)" : "Force Mock Parser"}
                </button>
              ))}
            </div>
            <p className="text-[10px] font-mono text-muted-foreground/55">
              Auto uses Gemini when GEMINI_API_KEY is set, otherwise falls back to mock. Force Mock always uses the deterministic parser.
            </p>
          </div>

          {/* Persistence */}
          <div className="space-y-1.5 border-t border-border/30 pt-4">
            <p className="text-xs font-mono font-semibold text-foreground/80 uppercase tracking-wider">Persistence</p>
            <div className="flex items-center gap-2">
              <Server className="h-4 w-4 text-sky-400" />
              <span className="text-xs font-mono text-sky-600 dark:text-sky-300">{persistenceMode}</span>
            </div>
            <p className="text-[10px] font-mono text-muted-foreground/55">
              Session state and audit events are stored server-side per browser session cookie. Data is lost when the server restarts. A database upgrade would enable durable persistence.
            </p>
          </div>

          {/* Session info */}
          {sessionMeta && (
            <div className="space-y-2 border-t border-border/30 pt-4">
              <p className="text-xs font-mono font-semibold text-foreground/80 uppercase tracking-wider">Session</p>
              <div className="rounded border border-border/30 bg-background/40 p-3 font-mono text-[10px] space-y-1">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">ID</span>
                  <span className="text-foreground/70">{sessionMeta.sessionId.slice(0, 16)}…</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Created</span>
                  <span className="text-foreground/70">{new Date(sessionMeta.createdAt).toLocaleTimeString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Commands</span>
                  <span className="text-foreground/70">{sessionMeta.totalCommands}</span>
                </div>
              </div>
            </div>
          )}

          {/* Safety note */}
          <div className="border-t border-border/30 pt-4 space-y-1">
            <p className="text-xs font-mono font-semibold text-foreground/80 uppercase tracking-wider">Safety</p>
            <div className="flex items-start gap-1.5">
              <XCircle className="h-3.5 w-3.5 text-red-400/70 mt-0.5 shrink-0" />
              <p className="text-[10px] font-mono text-muted-foreground/55">
                Physical execution is permanently gated by governance, simulation, and operator authority. All commands pass through the digital twin before any adapter pathway opens.
              </p>
            </div>
          </div>

          <Button variant="outline" size="sm" onClick={onClearSession} className="w-full border-red-500/20 text-red-500/70 hover:text-red-500 hover:bg-red-500/10 gap-1.5 font-mono text-xs">
            <Trash2 className="h-3.5 w-3.5" /> Clear Current Session
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─── AuditEventRow ────────────────────────────────────────────────────────────

interface AuditEventRowProps {
  evt: AuditEvent;
  expanded: boolean;
  onToggle: () => void;
}

function AuditEventRow({ evt, expanded, onToggle }: AuditEventRowProps) {
  const hasDetails = evt.details && Object.keys(evt.details).length > 0;
  const color = auditResultColor(evt.result);

  return (
    <div className="hover:bg-secondary/10 transition-colors">
      <button
        className="w-full px-4 py-2.5 flex items-start gap-3 text-left"
        onClick={hasDetails ? onToggle : undefined}
      >
        <div className="mt-0.5 shrink-0">
          {evt.result === "success" && <CheckCircle className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />}
          {evt.result === "blocked" && <XCircle className="h-3.5 w-3.5 text-red-600 dark:text-red-400" />}
          {evt.result === "warning" && <AlertTriangle className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />}
          {evt.result === "info" && <Info className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className={`text-[9px] font-mono font-bold uppercase ${color}`}>{evt.eventType}</span>
            <span className="text-[9px] font-mono text-muted-foreground/40 flex items-center gap-1">
              <Clock className="h-2.5 w-2.5" />{new Date(evt.timestamp).toLocaleTimeString()}
            </span>
            <span className="text-[9px] font-mono text-muted-foreground/30 ml-auto">T={evt.logicalTime}</span>
          </div>
          <div className={`text-[11px] font-mono truncate ${color} opacity-80`}>{evt.summary}</div>
        </div>
        {hasDetails && (
          <div className="shrink-0 text-muted-foreground/40 mt-0.5">
            {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </div>
        )}
      </button>

      {/* Expandable details */}
      <AnimatePresence>
        {expanded && hasDetails && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="overflow-hidden"
          >
            <pre className="px-12 pb-3 text-[10px] font-mono text-muted-foreground/60 bg-secondary/30">
              {JSON.stringify(evt.details, null, 2)}
            </pre>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── SimCard ──────────────────────────────────────────────────────────────────

interface SimCardProps {
  icon: React.ReactNode;
  name: string;
  deviceId: string;
  active: boolean;
  isTargeted: boolean | undefined;
  isApproved: boolean | undefined;
  isBlocked: boolean | undefined;
  value: string;
  valueColor: string;
  sub: string;
}

function SimCard({ icon, name, deviceId, active, isTargeted, isApproved, isBlocked, value, valueColor, sub }: SimCardProps) {
  const didUpdate = isTargeted && isApproved;
  const wasBlocked = isTargeted && isBlocked;

  return (
    <motion.div
      animate={
        didUpdate
          ? { scale: [1, 1.04, 1], borderColor: ["rgba(99,102,241,0.25)", "rgba(99,102,241,0.6)", "rgba(99,102,241,0.25)"] }
          : wasBlocked
            ? { borderColor: "rgba(239,68,68,0.35)" }
            : { borderColor: "rgba(255,255,255,0.08)" }
      }
      transition={{ duration: 0.55 }}
      className={`rounded-lg border p-3 flex flex-col gap-2 bg-background/40 relative overflow-hidden ${
        wasBlocked ? "border-red-500/25 bg-red-500/5" : "border-border/40"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className={active && !wasBlocked ? "text-primary/70" : "text-muted-foreground/35"}>{icon}</span>
        <div className={`h-1.5 w-1.5 rounded-full ${
          wasBlocked ? "bg-red-500" : didUpdate ? "bg-primary animate-pulse" : active ? "bg-emerald-700 dark:bg-emerald-500" : "bg-muted-foreground/25"
        }`} />
      </div>
      <div>
        <div className="text-[10px] font-mono font-semibold text-foreground/80 leading-tight">{name}</div>
        <div className="text-[9px] font-mono text-muted-foreground/35">{deviceId}</div>
      </div>
      <div>
        <div className={`text-sm font-mono font-bold ${valueColor}`}>{value}</div>
        <div className="text-[9px] font-mono text-muted-foreground/40">{sub}</div>
      </div>
      {wasBlocked && <XCircle className="absolute top-1.5 right-1.5 h-3 w-3 text-red-400/60" />}
    </motion.div>
  );
}
