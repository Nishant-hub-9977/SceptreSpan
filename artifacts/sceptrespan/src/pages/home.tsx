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
  Database,
  AlertTriangle,
  CheckCircle,
  XCircle,
  ShieldAlert,
  Copy,
  Download,
  Trash2,
  Zap,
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
  Server,
  LogOut,
  Sun,
  Moon,
  Share2,
  Link,
  Hexagon,
  FileText,
} from "lucide-react";
import { useAuth } from "@workspace/replit-auth-web";
import { useTheme } from "@/lib/theme";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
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
import { useGuestMode } from "@/lib/guest-mode";

// ─── Types ────────────────────────────────────────────────────────────────────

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

interface ProtocolStage {
  label: string;
  num: string;
  icon: React.ComponentType<{ className?: string }>;
  disabled?: boolean;
}

const PROTOCOL_STAGES: ProtocolStage[] = [
  { label: "INTENT",           num: "01", icon: Terminal },
  { label: "PARSER",           num: "02", icon: Cpu },
  { label: "GOVERNANCE",       num: "03", icon: Shield },
  { label: "SIMULATOR",        num: "04", icon: Zap },
  { label: "AUDIT",            num: "05", icon: Database },
  { label: "HARDWARE ADAPTER", num: "06", icon: Radio, disabled: true },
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
  if (status === "pass") return <CheckCircle className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" />;
  if (status === "fail") return <XCircle className="h-3.5 w-3.5 text-destructive shrink-0" />;
  return <AlertTriangle className="h-3.5 w-3.5 text-amber-500 shrink-0" />;
}

function parserBadgeClass(mode: string) {
  if (mode === "gemini") return "bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/20";
  if (mode === "fallback") return "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/20";
  return "bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/20";
}

function getActiveStageIndex(isPending: boolean, latestRun: RunData | null): number {
  if (isPending) return 1;
  if (latestRun) {
    if (latestRun.safetyDecision?.decision === "approved-for-simulation") return 3;
    return 2;
  }
  return 0;
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function Home() {
  const { user, logout } = useAuth();
  const { isGuest, exitGuestMode } = useGuestMode();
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

  // ── Bootstrap from server session ─────────────────────────────────────────
  useEffect(() => {
    if (sessionData?.data) {
      setSimState(sessionData.data.simulatorState);
      setSessionMeta(sessionData.data.session);
    }
  }, [sessionData]);

  useEffect(() => {
    if (auditData?.data) setLocalEvents(auditData.data);
  }, [auditData]);

  useEffect(() => {
    localStorage.setItem(PREF_KEY, parserPref);
  }, [parserPref]);

  // ── Handlers ──────────────────────────────────────────────────────────────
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
  const activeStage = getActiveStageIndex(isPending, latestRun);

  const metrics = sessionMeta ?? {
    totalCommands: 0,
    approvedCount: 0,
    blockedCount: 0,
    reviewCount: 0,
    fallbackCount: 0,
    currentLogicalTime: 0,
  };

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* ── ZONE 1: INSTITUTIONAL MASTHEAD ──────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b"
        style={{ backgroundColor: theme === "dark" ? "#080D0B" : "#1C1C2E", borderColor: theme === "dark" ? "rgba(0,196,180,0.15)" : "rgba(255,255,255,0.10)" }}>
        <div className="max-w-[1440px] mx-auto px-6 md:px-8 h-14 flex items-center justify-between">
          {/* Logo + brand */}
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-3">
              <Hexagon className="h-5 w-5 text-[#FAFAF8]/90" strokeWidth={1.5} />
              <span className="text-sm tracking-[0.18em] font-medium text-[#FAFAF8]">SCEPTRESPAN</span>
              <span className="hidden lg:inline text-[10px] text-[#FAFAF8]/50 tracking-widest uppercase">
                Governed AI Command Bridge
              </span>
            </div>
            <div className="h-4 w-px bg-white/15 hidden sm:block" />
            <div className="hidden sm:flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="hidden md:block text-[10px] uppercase tracking-widest text-[#FAFAF8]/65">
                Governance Active
              </span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2.5">
            {(user || isGuest) && (
              <div className="flex items-center gap-2 border border-white/15 px-2.5 py-1.5 bg-white/5">
                <div className={`h-5 w-5 rounded-full border flex items-center justify-center text-[9px] font-bold uppercase ${
                  isGuest
                    ? "bg-amber-500/20 border-amber-500/30 text-amber-400"
                    : "bg-emerald-500/20 border-emerald-500/30 text-emerald-400"
                }`}>
                  {isGuest ? "G" : (user?.firstName?.[0] || user?.email?.[0] || "O")}
                </div>
                <span className="hidden sm:block text-[10px] font-mono text-[#FAFAF8]/60 max-w-[100px] truncate">
                  {isGuest
                    ? "Guest Operator"
                    : user?.firstName
                      ? `${user.firstName}${user.lastName ? " " + user.lastName : ""}`
                      : user?.email?.split("@")[0] ?? "Operator"}
                </span>
                <button
                  onClick={isGuest ? exitGuestMode : logout}
                  title={isGuest ? "Exit guest mode" : "Log out"}
                  className="text-[#FAFAF8]/40 hover:text-red-400 transition-colors ml-0.5"
                >
                  <LogOut className="h-3 w-3" />
                </button>
              </div>
            )}
            <button
              onClick={toggleTheme}
              title={theme === "dark" ? "Light mode" : "Dark mode"}
              className="h-8 w-8 flex items-center justify-center border border-white/15 text-[#FAFAF8]/60 hover:text-[#FAFAF8] hover:bg-white/10 transition-colors"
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
      </header>

      {/* ── GUEST MODE BANNER ────────────────────────────────────────────── */}
      {isGuest && (
        <div className="bg-amber-500/10 border-b border-amber-500/25 px-6 py-2 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 border border-amber-500/30 px-1.5 py-px">GUEST</span>
            <span className="text-[11px] font-mono text-amber-700 dark:text-amber-400/80">
              Guest session — all commands processed with full governance, but session data is not persisted between visits.
            </span>
          </div>
          <button
            onClick={exitGuestMode}
            className="text-[10px] font-mono text-amber-700 dark:text-amber-400/80 hover:text-amber-800 dark:hover:text-amber-300 underline underline-offset-2 transition-colors shrink-0"
          >
            Sign in
          </button>
        </div>
      )}

      {/* ── ZONE 2: GOVERNANCE PROTOCOL RAIL ────────────────────────────── */}
      <div className="relative border-b border-border/50 overflow-hidden bg-secondary/20">
        <CinematicSection variant="governance">
          <div className="max-w-[1440px] mx-auto px-6 md:px-8 py-3 overflow-x-auto">
            <div className="flex items-center gap-0 min-w-max">
              {PROTOCOL_STAGES.map((stage, i) => {
                const isActive = i === activeStage;
                const isBlockedStage = i === 2 && isBlocked;
                const isApprovedStage = i === 2 && isApproved;
                const isPast = i < activeStage && !stage.disabled;
                return (
                  <React.Fragment key={i}>
                    <div className={`flex items-center gap-1.5 px-3 py-1.5 transition-colors ${
                      isBlockedStage
                        ? "bg-destructive/10 border border-destructive/25 rounded-sm"
                        : isActive
                        ? "bg-primary/10 border border-primary/25 rounded-sm"
                        : ""
                    }`}>
                      <span className={`text-[10px] font-mono font-bold tracking-[0.1em] ${
                        isBlockedStage ? "text-destructive/80" :
                        isActive ? "text-primary" :
                        isPast ? "text-muted-foreground/60" :
                        "text-muted-foreground/40"
                      }`}>{stage.num}</span>
                      <span className={`text-[10px] uppercase tracking-widest font-medium ${
                        isBlockedStage ? "text-destructive" :
                        isActive ? "text-primary font-semibold" :
                        isPast ? "text-muted-foreground/60" :
                        stage.disabled ? "text-muted-foreground/20" :
                        "text-muted-foreground/50"
                      }`}>{stage.label}</span>
                      {stage.disabled && (
                        <span className="text-[8px] font-mono text-destructive/40 border border-destructive/20 px-1 py-px ml-0.5">gated</span>
                      )}
                      {isBlockedStage && <XCircle className="h-3 w-3 text-destructive/60 shrink-0" />}
                      {isApprovedStage && <CheckCircle className="h-3 w-3 text-primary/70 shrink-0" />}
                    </div>
                    {i < PROTOCOL_STAGES.length - 1 && (
                      <ChevronRight className="h-3 w-3 text-border/40 shrink-0 mx-0.5" />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </CinematicSection>
      </div>

      {/* ── DEVICE TOPOLOGY (between rail and workspace) ─────────────────── */}
      <div className="border-b border-border/40">
        <CinematicSection variant="governance">
          <DeviceTopologyGraph
            latestRun={latestRun}
            isPending={isPending}
            simState={simState}
            commandText={commandText}
            highlightDeviceId={latestRun?.command?.deviceId ?? null}
          />
        </CinematicSection>
      </div>

      {/* ── ZONE 3: PRIMARY COMMAND WORKSPACE ───────────────────────────── */}
      <CinematicSection variant="hero">
        <section className="py-12 md:py-16">
          <div className="max-w-[1440px] mx-auto px-6 md:px-8">
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 xl:gap-8 items-start">

              {/* ── LEFT 8/12: COMMAND CONSOLE ─────────────────────── */}
              <div className="xl:col-span-8">
                <div className="border border-border bg-card shadow-sm">

                  {/* Header bar */}
                  <div className="border-b border-border/60 px-6 py-4 flex items-center justify-between bg-secondary/30">
                    <div className="flex items-center gap-2.5">
                      <Terminal className="h-4 w-4 text-muted-foreground/70" />
                      <span className="text-[11px] font-display font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                        Command Console
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className={`font-mono text-[9px] px-1.5 border ${parserBadgeClass(parserMode)}`}>
                        {parserMode === "gemini" ? "Gemini" : parserMode === "fallback" ? "Fallback" : "Mock"}
                        {parserPref === "mock" && <span className="opacity-50 ml-1">(forced)</span>}
                      </Badge>
                      {sessionMeta && (
                        <span className="text-[10px] font-mono text-muted-foreground/45">
                          T={metrics.currentLogicalTime}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 md:p-8 space-y-5">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.2em] text-muted-foreground/65 font-medium mb-3">
                        Declared Intent
                      </label>
                      <Textarea
                        ref={textareaRef}
                        value={commandText}
                        onChange={(e) => setCommandText(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Enter a natural language command… (⌘+Enter to submit)"
                        className="min-h-[140px] font-mono text-sm resize-none bg-background/60 border-border/60 focus-visible:ring-primary/40"
                        disabled={isPending}
                      />
                    </div>

                    <LiveIntentPreview commandText={commandText} />

                    {latestRun?.notes && latestRun.notes.length > 0 && (
                      <div className="space-y-1">
                        {latestRun.notes.map((note, i) => (
                          <div key={i} className="flex items-start gap-1.5 text-[10px] font-mono text-amber-600 dark:text-amber-400/80">
                            <Info className="h-3 w-3 mt-0.5 shrink-0" /> {note}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Primary action row */}
                    <div className="flex items-center justify-between pt-1">
                      <button
                        onClick={handleClearSession}
                        disabled={isPending}
                        className="text-[11px] font-mono text-muted-foreground/50 hover:text-muted-foreground transition-colors flex items-center gap-1.5 disabled:opacity-40"
                      >
                        <Trash2 className="h-3 w-3" /> Clear session
                      </button>
                      <Button
                        onClick={handleRun}
                        disabled={isPending || !commandText.trim()}
                        className="bg-primary hover:bg-primary/90 text-primary-foreground font-mono text-sm tracking-wider px-8 h-10"
                      >
                        {isPending ? (
                          <span className="flex items-center gap-2">
                            <span className="animate-spin h-3.5 w-3.5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full" />
                            Governing…
                          </span>
                        ) : "Submit to Governance"}
                      </Button>
                    </div>

                    {/* Sample commands — quiet, collapsed by default */}
                    <details className="group">
                      <summary className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground/45 cursor-pointer hover:text-muted-foreground/65 transition-colors list-none flex items-center gap-1.5 select-none">
                        <ChevronRight className="h-3 w-3 transition-transform group-open:rotate-90" />
                        Sample commands
                      </summary>
                      <div className="flex flex-wrap gap-1.5 mt-3 pl-4">
                        {SAMPLE_COMMANDS.map((cmd, i) => (
                          <button
                            key={i}
                            onClick={() => setCommandText(cmd.label)}
                            className={`text-[10px] font-mono px-2 py-1 border transition-colors cursor-pointer ${
                              cmd.unsafe
                                ? "border-destructive/20 bg-destructive/5 text-destructive/55 hover:bg-destructive/10"
                                : "border-border/40 bg-secondary/40 text-muted-foreground/70 hover:bg-secondary/70 hover:text-foreground"
                            }`}
                          >
                            {cmd.label}
                          </button>
                        ))}
                      </div>
                    </details>
                  </div>
                </div>
              </div>

              {/* ── RIGHT 4/12: GOVERNANCE VERDICT ─────────────────── */}
              <div className="xl:col-span-4">
                <div className={`border bg-card shadow-sm flex flex-col relative overflow-hidden ${
                  isBlocked
                    ? "border-destructive/30"
                    : isApproved
                    ? "border-primary/25"
                    : "border-border"
                }`}>
                  {isBlocked && <div className="absolute inset-0 bg-destructive/[0.03] pointer-events-none z-0" />}
                  {isApproved && <div className="absolute inset-0 bg-primary/[0.03] pointer-events-none z-0" />}

                  {/* Header */}
                  <div className="border-b border-border/60 px-5 py-4 bg-secondary/30 relative z-10 flex items-center gap-2">
                    <Shield className="h-4 w-4 text-muted-foreground/70" />
                    <span className="text-[11px] font-display font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                      Governance Assessment
                    </span>
                  </div>

                  {/* Decision verdict banner */}
                  {decision && (
                    <div className={`px-5 py-2.5 border-b border-border/40 flex items-center gap-2.5 relative z-10 ${
                      isBlocked
                        ? "bg-destructive/10"
                        : isReview
                        ? "bg-amber-500/10"
                        : "bg-primary/10"
                    }`}>
                      {isBlocked && <ShieldAlert className="h-4 w-4 text-destructive shrink-0" />}
                      {isReview && <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0" />}
                      {isApproved && <CheckCircle className="h-4 w-4 text-primary shrink-0" />}
                      <span className={`text-[11px] font-mono font-bold tracking-[0.15em] uppercase ${
                        isBlocked
                          ? "text-destructive"
                          : isReview
                          ? "text-amber-600 dark:text-amber-400"
                          : "text-primary"
                      }`}>
                        {decision.decision.replace(/-/g, " ")}
                      </span>
                      <span className="ml-auto text-[9px] font-mono text-muted-foreground/50 flex gap-2">
                        <span className="text-primary/60">{decision.passCount} pass</span>
                        {decision.failCount > 0 && <span className="text-destructive/60">{decision.failCount} fail</span>}
                      </span>
                    </div>
                  )}

                  {/* Article results */}
                  <div className="p-5 relative z-10 overflow-y-auto max-h-[400px]">
                    {isPending ? (
                      <div className="space-y-4 animate-pulse">
                        {[1,2,3,4,5,6].map(i => (
                          <div key={i} className="flex items-center gap-3">
                            <div className="h-3.5 w-3.5 rounded-full bg-secondary/60 shrink-0" />
                            <div className="space-y-1 flex-1">
                              <div className="h-2.5 bg-secondary/50 rounded w-24" />
                              <div className="h-2 bg-secondary/30 rounded w-36" />
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : decision ? (
                      <div className="space-y-0 divide-y divide-border/25">
                        <AnimatePresence>
                          {decision.articleResults.map((art, idx) => (
                            <motion.div
                              key={art.article}
                              initial={{ opacity: 0, x: -6 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: idx * 0.05 }}
                              className="flex items-start gap-3 py-3"
                            >
                              {articleIcon(art.status)}
                              <div className="flex-1 min-w-0">
                                <div className="text-[11px] font-mono font-semibold text-foreground/85 leading-tight">
                                  {art.article}
                                </div>
                                <div className="text-[10px] text-muted-foreground/65 leading-snug mt-0.5">
                                  {art.reason}
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                        {decision.finalReason && (
                          <div className="pt-3 text-[10px] font-mono text-muted-foreground/55 italic">
                            {decision.finalReason}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="flex items-center justify-center min-h-[220px] text-[11px] font-mono text-muted-foreground/45 italic text-center px-4 leading-relaxed">
                        Article assessment will appear after submitting a command to governance.
                      </div>
                    )}
                  </div>

                  {/* Parsed command — collapsible secondary */}
                  {command && (
                    <details className="border-t border-border/40 relative z-10 group/cmd">
                      <summary className="px-5 py-2.5 text-[10px] font-mono uppercase tracking-wider text-muted-foreground/50 cursor-pointer hover:text-muted-foreground/70 transition-colors list-none flex items-center gap-1.5 bg-secondary/20 select-none">
                        <Cpu className="h-3 w-3" />
                        <ChevronRight className="h-3 w-3 transition-transform group-open/cmd:rotate-90" />
                        Parsed command
                      </summary>
                      <pre className="p-4 text-[10px] font-mono text-foreground/55 bg-background/50 overflow-x-auto max-h-[200px] overflow-y-auto leading-relaxed">
                        {JSON.stringify(command, null, 2)}
                      </pre>
                    </details>
                  )}
                </div>
              </div>

            </div>
          </div>
        </section>
      </CinematicSection>

      {/* ── ZONE 4: VIRTUAL DEVICE SIMULATOR ────────────────────────────── */}
      <CinematicSection variant="simulator">
        <section className="py-12 md:py-16 border-t border-border/40">
          <div className="max-w-[1440px] mx-auto px-6 md:px-8 space-y-8">

            {/* Section heading */}
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl md:text-4xl font-medium text-foreground">
                  Virtual Device Simulator
                </h2>
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-muted-foreground/60 mt-2">
                  Pre-execution state · Simulator-first architecture · No physical execution
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[9px] border border-primary/20 text-primary/45 px-1.5 py-0.5 font-mono">
                  T={simState.lastUpdatedLogicalTime}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={copySimSnapshot}
                  className="h-6 text-[10px] font-mono gap-1 text-muted-foreground/50 hover:text-muted-foreground"
                >
                  <Copy className="h-2.5 w-2.5" />
                  {copiedSim ? "Copied" : "Snapshot"}
                </Button>
              </div>
            </div>

            {/* Device groups */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

              {/* SENSORS */}
              <div className="space-y-3">
                <h4 className="text-[10px] font-mono font-bold uppercase tracking-[0.28em] text-muted-foreground/60 pb-2 border-b border-border/50">
                  Sensors
                </h4>
                <SimCard icon={<Thermometer className="h-4 w-4" />} name="Temp Sensor" deviceId="temp-sensor-1"
                  active isTargeted={command?.deviceType === "sensor"}
                  isApproved={isApproved} isBlocked={false}
                  value={`${simState.temperatureC.toFixed(1)}°C`} valueColor="text-amber-600 dark:text-amber-400" sub="ambient" />
                <SimCard icon={<CircleDot className="h-4 w-4" />} name="Arduino LED Board" deviceId="arduino-led-1"
                  active={simState.ledOn} isTargeted={command?.deviceId === "arduino-led-1"}
                  isApproved={isApproved} isBlocked={isBlocked && command?.deviceId === "arduino-led-1"}
                  value={simState.ledOn ? "ON" : "OFF"}
                  valueColor={simState.ledOn ? "text-amber-600 dark:text-amber-400" : "text-muted-foreground"}
                  sub="LED1 state" />
              </div>

              {/* ACTUATORS */}
              <div className="space-y-3">
                <h4 className="text-[10px] font-mono font-bold uppercase tracking-[0.28em] text-muted-foreground/60 pb-2 border-b border-border/50">
                  Actuators
                </h4>
                <SimCard icon={<ChevronRight className="h-4 w-4" />} name="Servo Arm" deviceId="servo-arm-1"
                  active={simState.servoAngle > 0} isTargeted={command?.deviceId === "servo-arm-1"}
                  isApproved={isApproved} isBlocked={isBlocked && command?.deviceId === "servo-arm-1"}
                  value={`${simState.servoAngle}°`} valueColor="text-sky-600 dark:text-sky-400" sub="angle (0–180°)" />
                <SimCard icon={<Radio className="h-4 w-4" />} name="RPi GPIO" deviceId="rpi-1"
                  active={simState.gpio4High} isTargeted={command?.deviceId === "rpi-1"}
                  isApproved={isApproved} isBlocked={isBlocked && command?.deviceId === "rpi-1"}
                  value={simState.gpio4High ? "HIGH" : "LOW"}
                  valueColor={simState.gpio4High ? "text-primary" : "text-muted-foreground"}
                  sub="GPIO4 pin" />
              </div>

              {/* NETWORK NODES */}
              <div className="space-y-3">
                <h4 className="text-[10px] font-mono font-bold uppercase tracking-[0.28em] text-muted-foreground/60 pb-2 border-b border-border/50">
                  Network Nodes
                </h4>
                <SimCard icon={<Wifi className="h-4 w-4" />} name="ESP32 Node" deviceId="esp32-node-1"
                  active={simState.esp32Connected} isTargeted={command?.deviceId === "esp32-node-1"}
                  isApproved={isApproved} isBlocked={isBlocked && command?.deviceId === "esp32-node-1"}
                  value={simState.esp32Connected ? "Connected" : "Offline"}
                  valueColor={simState.esp32Connected ? "text-primary" : "text-destructive"}
                  sub="network status" />
              </div>

              {/* SECURITY DEVICES */}
              <div className="space-y-3">
                <h4 className="text-[10px] font-mono font-bold uppercase tracking-[0.28em] text-muted-foreground/60 pb-2 border-b border-border/50">
                  Security Devices
                </h4>
                <SimCard icon={<Camera className="h-4 w-4" />} name="Security Cam" deviceId="cam-pantilt-1"
                  active={simState.cameraMode !== "idle"} isTargeted={command?.deviceId === "cam-pantilt-1"}
                  isApproved={isApproved} isBlocked={isBlocked && command?.deviceId === "cam-pantilt-1"}
                  value={simState.cameraMode}
                  valueColor={
                    simState.cameraMode === "scan" ? "text-primary" :
                    simState.cameraMode === "blocked" ? "text-destructive" :
                    "text-muted-foreground"
                  }
                  sub="pan-tilt mode" />
              </div>

            </div>
          </div>
        </section>
      </CinematicSection>

      {/* ── ZONE 5: HARDWARE ADAPTER + IMMUTABLE LEDGER ─────────────────── */}
      <CinematicSection variant="audit">
        <section className="py-12 md:py-16 border-t border-border/40">
          <div className="max-w-[1440px] mx-auto px-6 md:px-8">
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-14 items-start">

              {/* Hardware Adapter — 5/12 */}
              <div className="xl:col-span-5">
                <HardwareConnectionPanel simState={simState} onAuditEvent={handleHardwareAuditEvent} />
              </div>

              {/* Immutable Ledger — 7/12 */}
              <div className="xl:col-span-7">
                <div className="border border-border bg-card shadow-sm">

                  {/* Ledger header */}
                  <div className="border-b border-border/60 px-5 py-4 flex items-center justify-between bg-secondary/30">
                    <div className="flex items-center gap-2.5">
                      <FileText className="h-4 w-4 text-muted-foreground/70" strokeWidth={1.5} />
                      <span className="text-[11px] font-display font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                        Immutable Record
                      </span>
                      {localEvents.length > 0 && (
                        <span className="text-[9px] bg-secondary border border-border/40 px-1.5 py-0.5 font-mono text-muted-foreground/60">
                          {localEvents.length} events
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="sm" onClick={copyAudit}
                        className="h-6 text-[10px] font-mono gap-1 text-muted-foreground/55 hover:text-foreground"
                        disabled={localEvents.length === 0}>
                        <Copy className="h-2.5 w-2.5" />{copiedAudit ? "Copied" : "Copy"}
                      </Button>
                      <Button variant="ghost" size="sm" onClick={exportAudit}
                        className="h-6 text-[10px] font-mono gap-1 text-muted-foreground/55 hover:text-foreground"
                        disabled={localEvents.length === 0}>
                        <Download className="h-2.5 w-2.5" /> Export
                      </Button>
                      <Button variant="ghost" size="sm" onClick={handleShareAudit}
                        className="h-6 text-[10px] font-mono gap-1 text-primary/45 hover:text-primary"
                        disabled={localEvents.length === 0}>
                        <Share2 className="h-2.5 w-2.5" /> Share
                      </Button>
                    </div>
                  </div>

                  {/* Ledger entries */}
                  <div className="max-h-[480px] overflow-y-auto">
                    {localEvents.length === 0 ? (
                      <div className="py-16 text-center text-[11px] font-mono text-muted-foreground/40 italic">
                        No records yet. Submit a command to begin.
                      </div>
                    ) : (
                      <div className="divide-y divide-border/20">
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
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
      </CinematicSection>

      {/* ── FOOTER ───────────────────────────────────────────────────────── */}
      <footer className="border-t"
        style={{ backgroundColor: theme === "dark" ? "#080D0B" : "#1C1C2E", borderColor: theme === "dark" ? "rgba(0,196,180,0.12)" : "rgba(255,255,255,0.08)" }}>
        <div className="max-w-[1440px] mx-auto px-6 md:px-8 py-3 flex items-center justify-between gap-4 flex-wrap">
          <span className="hidden sm:block text-[10px] font-mono text-[#FAFAF8]/40 tracking-wider uppercase">
            SceptreSpan · Governed AI Command Bridge · Simulator-first · Hardware-gated · Audit-secured
          </span>
          <div className="flex items-center gap-6 text-[10px] font-mono uppercase tracking-widest">
            <span className="text-[#FAFAF8]/55">Commands: {metrics.totalCommands}</span>
            <span className="text-[#FAFAF8]/30">·</span>
            <span className="text-emerald-400/65">Approved: {metrics.approvedCount}</span>
            <span className="text-[#FAFAF8]/30">·</span>
            <span className="text-red-400/65">Blocked: {metrics.blockedCount}</span>
            <span className="text-[#FAFAF8]/30">·</span>
            <span className="text-[#FAFAF8]/45">T={metrics.currentLogicalTime}</span>
          </div>
        </div>
      </footer>

      {/* Share Audit Dialog ── */}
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
              <div className="flex items-start gap-2 text-xs font-mono text-destructive">
                <XCircle className="h-4 w-4 shrink-0 mt-0.5" /> {shareError}
              </div>
            )}
            {shareLink && (
              <div className="space-y-3">
                <div className="flex items-start gap-2 text-xs font-mono text-primary">
                  <CheckCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  Read-only link generated. Anyone with this link can view the audit trail.
                </div>
                <div className="border border-border/50 bg-background/60 p-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <Link className="h-3.5 w-3.5 text-muted-foreground/65 shrink-0" />
                    <span className="text-[10px] font-mono text-muted-foreground/80 break-all leading-relaxed flex-1">
                      {shareLink}
                    </span>
                  </div>
                  <Button variant="outline" size="sm" onClick={copyShareLink}
                    className="w-full h-7 text-[10px] font-mono border-border/60 gap-1.5">
                    <Copy className="h-3 w-3" />
                    {copiedShareLink ? "Copied!" : "Copy Link"}
                  </Button>
                </div>
                {shareExpiry && (
                  <p className="text-[10px] font-mono text-muted-foreground/55 flex items-center gap-1.5">
                    <Clock className="h-3 w-3" /> Expires: {shareExpiry}
                  </p>
                )}
                <div className="border-t border-border/30 pt-3">
                  <p className="text-[10px] font-mono text-muted-foreground/55 leading-relaxed">
                    This link captures a snapshot of the current audit trail. New events will not appear in the shared view. The link expires after 24 hours.
                  </p>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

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
        <button className="h-8 px-3 flex items-center gap-1.5 border border-white/15 text-[#FAFAF8]/60 hover:text-[#FAFAF8] hover:bg-white/10 transition-colors text-[11px] font-mono">
          <Settings className="h-3.5 w-3.5" /> Settings
        </button>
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
            <div className="grid grid-cols-2 gap-2">
              {(["auto", "mock"] as ParserPref[]).map((mode) => (
                <button
                  key={mode}
                  onClick={() => onParserPrefChange(mode)}
                  className={`text-xs font-mono border px-3 py-2 transition-colors ${
                    parserPref === mode
                      ? "bg-primary/15 border-primary/40 text-primary"
                      : "border-border/50 text-muted-foreground hover:bg-secondary"
                  }`}
                >
                  {mode === "auto" ? "Auto (use Gemini if available)" : "Mock (always use mock parser)"}
                </button>
              ))}
            </div>
          </div>

          {/* Persistence */}
          <div className="space-y-1.5">
            <p className="text-xs font-mono font-semibold text-foreground/80 uppercase tracking-wider">Persistence</p>
            <div className="flex items-center gap-2 text-xs font-mono">
              <Server className="h-3.5 w-3.5 text-muted-foreground/65" />
              <span className="text-muted-foreground/80">
                {persistenceMode === "database" ? "PostgreSQL Database" :
                 persistenceMode === "server-session" ? "Server Session (in-memory)" :
                 "Local (client-side)"}
              </span>
            </div>
            {sessionMeta && (
              <div className="text-[10px] font-mono text-muted-foreground/55 pl-5">
                {sessionMeta.totalCommands} commands this session · T={sessionMeta.currentLogicalTime}
              </div>
            )}
          </div>

          {/* Architecture note */}
          <div className="border border-border/40 bg-secondary/30 p-3 space-y-1.5">
            <p className="text-[10px] font-mono font-semibold text-muted-foreground/70 uppercase tracking-wider">
              Architecture
            </p>
            <p className="text-[10px] font-mono text-muted-foreground/60 leading-relaxed">
              Physical execution is permanently gated by governance, simulation, and operator authority. All commands pass through the digital twin before any hardware adapter pathway opens.
            </p>
          </div>

          <Button variant="outline" size="sm" onClick={onClearSession}
            className="w-full border-destructive/20 text-destructive/60 hover:text-destructive hover:bg-destructive/10 gap-1.5 font-mono text-xs">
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
            <span className="text-[9px] font-mono text-muted-foreground/50 flex items-center gap-1">
              <Clock className="h-2.5 w-2.5" />{new Date(evt.timestamp).toLocaleTimeString()}
            </span>
            <span className="text-[9px] font-mono text-muted-foreground/40 ml-auto">T={evt.logicalTime}</span>
          </div>
          <div className={`text-[11px] font-mono truncate ${color}`}>{evt.summary}</div>
        </div>
        {hasDetails && (
          <div className="shrink-0 text-muted-foreground/45 mt-0.5">
            {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </div>
        )}
      </button>
      <AnimatePresence>
        {expanded && hasDetails && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="overflow-hidden"
          >
            <pre className="px-12 pb-3 text-[10px] font-mono text-muted-foreground/65 bg-secondary/30">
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
          ? { scale: [1, 1.03, 1], borderColor: ["rgba(99,102,241,0.2)", "rgba(99,102,241,0.5)", "rgba(99,102,241,0.2)"] }
          : wasBlocked
            ? { borderColor: "rgba(239,68,68,0.35)" }
            : { borderColor: "rgba(255,255,255,0.06)" }
      }
      transition={{ duration: 0.5 }}
      className={`border p-3 flex flex-col gap-2 bg-background/50 relative overflow-hidden hover:bg-card/50 hover:shadow-sm transition-all ${
        wasBlocked ? "border-red-500/25 bg-red-500/5" : "border-border/40"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className={active && !wasBlocked ? "text-primary/75" : "text-muted-foreground/45"}>{icon}</span>
        <div className={`h-2 w-2 rounded-full border ${
          wasBlocked ? "bg-red-500 border-red-400" :
          didUpdate ? "bg-primary border-primary/60 animate-pulse" :
          active ? "bg-emerald-600 dark:bg-emerald-500 border-emerald-400/40" :
          "bg-muted-foreground/20 border-muted-foreground/10"
        }`} />
      </div>
      <div>
        <div className="text-[10px] font-mono font-semibold text-foreground/80 leading-tight">{name}</div>
        <div className="text-[9px] font-mono text-muted-foreground/45">{deviceId}</div>
      </div>
      <div>
        <div className={`text-sm font-mono font-bold ${valueColor}`}>{value}</div>
        <div className="text-[9px] font-mono text-muted-foreground/50">{sub}</div>
      </div>
      {wasBlocked && <XCircle className="absolute top-1.5 right-1.5 h-3 w-3 text-red-400/55" />}
    </motion.div>
  );
}
