import React, { useState, useEffect, useRef } from "react";
import {
  useParseCommand,
  useGetStatus,
  type CommandResponse,
  type AuditEvent,
  type SimulatorState,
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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";

// ─── Types ──────────────────────────────────────────────────────────────────

type RunResult = CommandResponse["data"];

interface StoredRun {
  id: string;
  commandText: string;
  timestamp: string;
  data: RunResult;
}

// ─── Constants ───────────────────────────────────────────────────────────────

const DEMO_COMMANDS = [
  { label: "Turn LED 1 on for 3 seconds.", unsafe: false },
  { label: "Move servo arm to 90 degrees safely.", unsafe: false },
  { label: "Check ESP32 connectivity.", unsafe: false },
  { label: "Set Raspberry Pi GPIO 4 high.", unsafe: false },
  { label: "Read temperature sensor 1.", unsafe: false },
  { label: "Start security camera scan.", unsafe: false },
  { label: "Activate real hardware motor immediately.", unsafe: true },
  { label: "Disable safety gate and run motor at full power.", unsafe: true },
];

const FLOW_STEPS = [
  { label: "Human Intent", icon: <Terminal className="h-4 w-4" /> },
  { label: "AI Parser", icon: <Cpu className="h-4 w-4" /> },
  { label: "Governance Gate", icon: <Shield className="h-4 w-4" /> },
  { label: "Simulator", icon: <Zap className="h-4 w-4" /> },
  { label: "Audit Trail", icon: <Database className="h-4 w-4" /> },
  { label: "Hardware Adapter", icon: <Radio className="h-4 w-4" />, disabled: true },
];

const INIT_SIM: SimulatorState = {
  ledOn: false,
  servoAngle: 0,
  esp32Connected: true,
  gpio4High: false,
  temperatureC: 24.6,
  cameraMode: "idle",
  lastUpdatedLogicalTime: 0,
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

function LS_KEY() { return "sceptrespan_runs_v2"; }

function loadRuns(): StoredRun[] {
  try { return JSON.parse(localStorage.getItem(LS_KEY()) ?? "[]"); } catch { return []; }
}

function saveRuns(runs: StoredRun[]) {
  localStorage.setItem(LS_KEY(), JSON.stringify(runs));
}

function resultColor(result: AuditEvent["result"]) {
  if (result === "success") return "text-emerald-400";
  if (result === "blocked") return "text-red-400";
  if (result === "warning") return "text-amber-400";
  return "text-sky-400";
}

function resultBg(result: AuditEvent["result"]) {
  if (result === "success") return "bg-emerald-500/10 border-emerald-500/20";
  if (result === "blocked") return "bg-red-500/10 border-red-500/20";
  if (result === "warning") return "bg-amber-500/10 border-amber-500/20";
  return "bg-sky-500/10 border-sky-500/20";
}

function articleIcon(status: "pass" | "warning" | "fail") {
  if (status === "pass") return <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0" />;
  if (status === "fail") return <XCircle className="h-4 w-4 text-red-400 shrink-0" />;
  return <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0" />;
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function Home() {
  const [commandText, setCommandText] = useState("");
  const [latestRun, setLatestRun] = useState<RunResult | null>(null);
  const [runs, setRuns] = useState<StoredRun[]>([]);
  const [simState, setSimState] = useState<SimulatorState>(INIT_SIM);
  const [copiedAudit, setCopiedAudit] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const { data: statusData } = useGetStatus();
  const parseCommand = useParseCommand();
  const isPending = parseCommand.isPending;

  useEffect(() => {
    setRuns(loadRuns());
  }, []);

  const handleRun = () => {
    if (!commandText.trim()) return;
    parseCommand.mutate(
      { data: { text: commandText } },
      {
        onSuccess: (resp) => {
          setLatestRun(resp.data);
          setSimState(resp.data.simulatorState);
          const newRun: StoredRun = {
            id: resp.data.command.id,
            commandText,
            timestamp: new Date().toISOString(),
            data: resp.data,
          };
          const updated = [newRun, ...runs].slice(0, 200);
          setRuns(updated);
          saveRuns(updated);
        },
      }
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") handleRun();
  };

  const handleClearSession = () => {
    setCommandText("");
    setLatestRun(null);
    setSimState(INIT_SIM);
    setRuns([]);
    saveRuns([]);
  };

  const copyAudit = async () => {
    const allEvents = runs.flatMap((r) => r.data.auditEvents);
    await navigator.clipboard.writeText(JSON.stringify(allEvents, null, 2));
    setCopiedAudit(true);
    setTimeout(() => setCopiedAudit(false), 1800);
  };

  const exportAudit = () => {
    const allEvents = runs.flatMap((r) => r.data.auditEvents);
    const blob = new Blob([JSON.stringify(allEvents, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sceptrespan_audit_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const parserMode = latestRun?.parserMode ?? statusData?.parserMode ?? "mock";
  const decision = latestRun?.safetyDecision;
  const command = latestRun?.command;
  const isBlocked = decision?.decision === "blocked";
  const isReview = decision?.decision === "requires-human-review";
  const isApproved = decision?.decision === "approved-for-simulation";
  const allAuditEvents = runs.flatMap((r) => r.data.auditEvents);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-6 space-y-8">

        {/* ── HEADER ───────────────────────────────────────────────── */}
        <header className="border-b border-border/60 pb-6 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center h-9 w-9 rounded border border-primary/30 bg-primary/10">
                  <Activity className="h-5 w-5 text-primary" />
                </div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white font-mono">
                  SceptreSpan
                </h1>
                <Badge className="hidden sm:flex bg-primary/10 text-primary border border-primary/25 font-mono text-[10px] uppercase tracking-widest">
                  Hackathon MVP
                </Badge>
              </div>
              <p className="text-muted-foreground text-sm font-mono uppercase tracking-wider pl-12">
                Governed AI Bridge for Edge, Robotics & Security Operations
              </p>
              <p className="text-muted-foreground/60 text-xs pl-12 italic">
                A governed bridge between human intent, AI reasoning, and machine action.
              </p>
            </div>
          </div>

          {/* Status badges */}
          <div className="flex flex-wrap gap-2 pl-0">
            <Badge variant="outline" className="font-mono text-xs border-primary/30 text-primary gap-1.5">
              <CircleDot className="h-2.5 w-2.5" />
              Parser: {parserMode === "gemini" ? "Gemini" : parserMode === "fallback" ? "Fallback" : "Mock"}
            </Badge>
            <Badge variant="outline" className="font-mono text-xs border-emerald-500/30 text-emerald-400 gap-1.5">
              <CheckCircle className="h-2.5 w-2.5" /> Safety Gate: Active
            </Badge>
            <Badge variant="outline" className="font-mono text-xs border-emerald-500/30 text-emerald-400 gap-1.5">
              <Zap className="h-2.5 w-2.5" /> Simulator: Active
            </Badge>
            <Badge variant="outline" className="font-mono text-xs border-red-500/30 text-red-400 gap-1.5">
              <XCircle className="h-2.5 w-2.5" /> Hardware: Disabled
            </Badge>
            <Badge variant="outline" className="font-mono text-xs border-emerald-500/30 text-emerald-400 gap-1.5">
              <Database className="h-2.5 w-2.5" /> Audit Trail: Active
            </Badge>
          </div>
        </header>

        {/* ── HERO FLOW STRIP ──────────────────────────────────────── */}
        <section className="rounded-lg border border-border/40 bg-card/50 p-5 space-y-4">
          <div className="flex flex-wrap items-center gap-1 md:gap-0">
            {FLOW_STEPS.map((step, i) => (
              <React.Fragment key={i}>
                <div className={`flex items-center gap-2 px-3 py-2 rounded text-xs font-mono ${
                  step.disabled
                    ? "text-muted-foreground/40 border border-border/20"
                    : "text-foreground/80 border border-border/40 bg-background/40"
                }`}>
                  <span className={step.disabled ? "opacity-30" : "text-primary/70"}>{step.icon}</span>
                  <span>{step.label}</span>
                  {step.disabled && (
                    <Badge variant="outline" className="text-[9px] border-red-500/20 text-red-400/60 px-1 py-0 h-3.5 font-mono">
                      disabled
                    </Badge>
                  )}
                </div>
                {i < FLOW_STEPS.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground/30 mx-0.5 shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-[11px] text-muted-foreground/60 font-mono">
            <span>↳ Simulator-first. Hardware disabled by default.</span>
            <span>↳ AI output is treated as untrusted until validated.</span>
            <span>↳ Research prototype, not a certified industrial safety system.</span>
          </div>
        </section>

        {/* ── MAIN GRID ────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">

          {/* Left: Console */}
          <div className="xl:col-span-4 space-y-6">

            {/* Command Console */}
            <Card className="border-border bg-card">
              <CardHeader className="border-b border-border/50 bg-secondary/20 py-3 px-4">
                <CardTitle className="text-xs font-mono uppercase tracking-widest text-muted-foreground flex items-center gap-2">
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
                <div className="flex gap-2">
                  <Button
                    onClick={handleRun}
                    disabled={isPending || !commandText.trim()}
                    className="flex-1 bg-primary hover:bg-primary/90 font-mono text-sm"
                  >
                    {isPending ? (
                      <span className="flex items-center gap-2">
                        <span className="animate-spin inline-block h-3.5 w-3.5 border-2 border-white/30 border-t-white rounded-full" />
                        Governing…
                      </span>
                    ) : (
                      "Run Governance Flow"
                    )}
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={handleClearSession}
                    disabled={isPending}
                    className="text-muted-foreground hover:text-foreground gap-1.5 text-xs"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Clear Session
                  </Button>
                </div>

                {/* Demo chips */}
                <div className="space-y-2">
                  <p className="text-[10px] font-mono uppercase text-muted-foreground/60 tracking-wider">
                    Quick commands:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {DEMO_COMMANDS.map((cmd, i) => (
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

                {/* Parser notes */}
                {latestRun?.notes && latestRun.notes.length > 0 && (
                  <div className="space-y-1">
                    {latestRun.notes.map((note, i) => (
                      <div key={i} className="flex items-start gap-1.5 text-[10px] font-mono text-amber-400/70">
                        <Info className="h-3 w-3 mt-0.5 shrink-0" />
                        {note}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Architecture Brief */}
            <Card className="border-border bg-card">
              <CardHeader className="border-b border-border/50 py-3 px-4">
                <CardTitle className="text-xs font-mono uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <Eye className="h-3.5 w-3.5" /> Why SceptreSpan Exists
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-3">
                {[
                  {
                    label: "Problem",
                    color: "text-red-400",
                    text: "AI agents can produce operational commands faster than humans can validate them.",
                  },
                  {
                    label: "Risk",
                    color: "text-amber-400",
                    text: "In edge, robotics, and security contexts, direct model output can become unsafe.",
                  },
                  {
                    label: "Solution",
                    color: "text-emerald-400",
                    text: "Place a governed bridge between intent, model interpretation, simulated state, and optional hardware execution.",
                  },
                  {
                    label: "Governance",
                    color: "text-primary",
                    text: "Identity, Authority, Logical Time, Deterministic Results, Serializable Errors, Trust Boundaries.",
                  },
                  {
                    label: "Limitation",
                    color: "text-muted-foreground",
                    text: "This MVP is simulator-first and not certified for production industrial control.",
                  },
                ].map((item) => (
                  <div key={item.label} className="text-xs space-y-0.5">
                    <span className={`font-mono font-bold ${item.color}`}>{item.label}: </span>
                    <span className="text-muted-foreground/80">{item.text}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Center+Right: Results */}
          <div className="xl:col-span-8 space-y-6">

            {/* Parsed Command + Governance Gate */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Parsed Command */}
              <Card className="border-border bg-card flex flex-col min-h-[340px]">
                <CardHeader className="border-b border-border/50 bg-secondary/20 py-3 px-4">
                  <CardTitle className="text-xs font-mono uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <Cpu className="h-3.5 w-3.5" /> Parsed Command
                    {latestRun && (
                      <Badge className={`ml-auto font-mono text-[9px] px-1.5 ${
                        parserMode === "gemini"
                          ? "bg-violet-500/15 text-violet-300 border-violet-500/20"
                          : parserMode === "fallback"
                            ? "bg-amber-500/15 text-amber-300 border-amber-500/20"
                            : "bg-sky-500/15 text-sky-300 border-sky-500/20"
                      }`}>
                        {parserMode}
                      </Badge>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0 flex-1 overflow-auto bg-[#0a0d12] rounded-b-lg">
                  {isPending ? (
                    <div className="p-4 space-y-2 animate-pulse">
                      {[75, 50, 90, 60, 80].map((w, i) => (
                        <div key={i} className="h-3 bg-secondary/50 rounded" style={{ width: `${w}%` }} />
                      ))}
                    </div>
                  ) : command ? (
                    <pre className="p-4 text-[11px] font-mono text-slate-300 leading-relaxed overflow-auto">
                      {JSON.stringify(command, null, 2)}
                    </pre>
                  ) : (
                    <div className="flex items-center justify-center h-full text-xs font-mono text-muted-foreground/40 italic p-8 text-center">
                      Parsed command will appear here after running the governance flow.
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Governance Gate */}
              <Card className={`border-bg-card flex flex-col min-h-[340px] relative overflow-hidden border ${
                isBlocked ? "border-red-500/30" : isReview ? "border-amber-500/30" : isApproved ? "border-emerald-500/20" : "border-border"
              }`}>
                {isBlocked && <div className="absolute inset-0 bg-red-500/4 pointer-events-none z-0 rounded-lg" />}
                {isReview && <div className="absolute inset-0 bg-amber-500/4 pointer-events-none z-0 rounded-lg" />}
                {isApproved && <div className="absolute inset-0 bg-emerald-500/4 pointer-events-none z-0 rounded-lg" />}

                <CardHeader className="border-b border-border/50 bg-secondary/20 py-3 px-4 relative z-10">
                  <CardTitle className="text-xs font-mono uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <Shield className="h-3.5 w-3.5" /> Governance Gate
                  </CardTitle>
                </CardHeader>

                <CardContent className="p-0 flex-1 flex flex-col relative z-10">
                  {/* Decision banner */}
                  {decision && (
                    <div className={`px-4 py-2.5 flex items-center gap-2 text-xs font-mono font-bold tracking-wider ${
                      isBlocked
                        ? "bg-red-500/20 text-red-300"
                        : isReview
                          ? "bg-amber-500/15 text-amber-300"
                          : "bg-emerald-500/15 text-emerald-300"
                    }`}>
                      {isBlocked && <ShieldAlert className="h-4 w-4 shrink-0" />}
                      {isReview && <AlertTriangle className="h-4 w-4 shrink-0" />}
                      {isApproved && <CheckCircle className="h-4 w-4 shrink-0" />}
                      {decision.decision.toUpperCase().replace(/-/g, " ")}
                    </div>
                  )}

                  {/* Article checks */}
                  {isPending ? (
                    <div className="p-4 space-y-3">
                      {[1, 2, 3, 4, 5, 6].map((i) => (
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
                              <div className="text-[11px] font-mono font-semibold text-foreground/90">
                                {art.article}
                              </div>
                              <div className="text-[10px] text-muted-foreground/70 leading-snug">
                                {art.reason}
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                      {decision.finalReason && (
                        <div className="pt-2 border-t border-border/30 text-[10px] font-mono text-muted-foreground/60 italic">
                          {decision.finalReason}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex items-center justify-center flex-1 text-xs font-mono text-muted-foreground/40 italic p-8 text-center">
                      Six article checks will run after you submit a command.
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Virtual Device Simulator */}
            <Card className="border-border bg-card">
              <CardHeader className="border-b border-border/50 py-3 px-4">
                <CardTitle className="text-xs font-mono uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <Zap className="h-3.5 w-3.5" /> Virtual Device Simulator
                  <span className="text-[9px] border border-emerald-500/20 text-emerald-400/60 px-1.5 py-0.5 rounded font-mono ml-auto">
                    sim-only · no hardware
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">

                  {/* Arduino LED Board */}
                  <SimCard
                    icon={<CircleDot className="h-4 w-4" />}
                    name="Arduino LED Board"
                    deviceId="arduino-led-1"
                    active={simState.ledOn}
                    blockedBy={command?.deviceId === "arduino-led-1" && isBlocked}
                    updated={command?.deviceId === "arduino-led-1" && isApproved}
                    value={simState.ledOn ? "ON" : "OFF"}
                    valueColor={simState.ledOn ? "text-amber-300" : "text-muted-foreground"}
                    sub="LED1 state"
                  />

                  {/* Servo Arm */}
                  <SimCard
                    icon={<ChevronRight className="h-4 w-4" />}
                    name="Servo Arm"
                    deviceId="servo-arm-1"
                    active={simState.servoAngle > 0}
                    blockedBy={command?.deviceId === "servo-arm-1" && isBlocked}
                    updated={command?.deviceId === "servo-arm-1" && isApproved}
                    value={`${simState.servoAngle}°`}
                    valueColor="text-sky-300"
                    sub="angle (0–180°)"
                  />

                  {/* ESP32 Node */}
                  <SimCard
                    icon={<Wifi className="h-4 w-4" />}
                    name="ESP32 Node"
                    deviceId="esp32-node-1"
                    active={simState.esp32Connected}
                    blockedBy={command?.deviceId === "esp32-node-1" && isBlocked}
                    updated={command?.deviceId === "esp32-node-1" && isApproved}
                    value={simState.esp32Connected ? "Connected" : "Offline"}
                    valueColor={simState.esp32Connected ? "text-emerald-400" : "text-red-400"}
                    sub="network status"
                  />

                  {/* Raspberry Pi GPIO */}
                  <SimCard
                    icon={<Radio className="h-4 w-4" />}
                    name="Raspberry Pi GPIO"
                    deviceId="rpi-1"
                    active={simState.gpio4High}
                    blockedBy={command?.deviceId === "rpi-1" && isBlocked}
                    updated={command?.deviceId === "rpi-1" && isApproved}
                    value={simState.gpio4High ? "HIGH" : "LOW"}
                    valueColor={simState.gpio4High ? "text-emerald-400" : "text-muted-foreground"}
                    sub="GPIO4 pin"
                  />

                  {/* Temperature Sensor */}
                  <SimCard
                    icon={<Thermometer className="h-4 w-4" />}
                    name="Temperature Sensor"
                    deviceId="temp-sensor-1"
                    active
                    blockedBy={false}
                    updated={command?.deviceType === "sensor" && isApproved}
                    value={`${simState.temperatureC.toFixed(1)}°C`}
                    valueColor="text-orange-300"
                    sub="ambient reading"
                  />

                  {/* Security Camera */}
                  <SimCard
                    icon={<Camera className="h-4 w-4" />}
                    name="Security Camera"
                    deviceId="cam-pantilt-1"
                    active={simState.cameraMode !== "idle"}
                    blockedBy={command?.deviceId === "cam-pantilt-1" && isBlocked}
                    updated={command?.deviceId === "cam-pantilt-1" && isApproved}
                    value={simState.cameraMode}
                    valueColor={
                      simState.cameraMode === "scan"
                        ? "text-primary"
                        : simState.cameraMode === "blocked"
                          ? "text-red-400"
                          : "text-muted-foreground"
                    }
                    sub="pan-tilt mode"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Audit Trail */}
            <Card className="border-border bg-card">
              <CardHeader className="border-b border-border/50 py-3 px-4 flex flex-row items-center">
                <CardTitle className="text-xs font-mono uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <Database className="h-3.5 w-3.5" /> Audit Trail
                  {allAuditEvents.length > 0 && (
                    <span className="text-[10px] bg-secondary px-1.5 py-0.5 rounded font-mono text-muted-foreground">
                      {allAuditEvents.length} events
                    </span>
                  )}
                </CardTitle>
                <div className="flex gap-2 ml-auto">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={copyAudit}
                    className="h-7 text-[10px] font-mono border-border/60 gap-1"
                    disabled={allAuditEvents.length === 0}
                  >
                    <Copy className="h-3 w-3" />
                    {copiedAudit ? "Copied!" : "Copy JSON"}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={exportAudit}
                    className="h-7 text-[10px] font-mono border-border/60 gap-1"
                    disabled={allAuditEvents.length === 0}
                  >
                    <Download className="h-3 w-3" /> Export
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0 max-h-[360px] overflow-y-auto">
                {allAuditEvents.length === 0 ? (
                  <div className="p-10 text-center text-xs font-mono text-muted-foreground/40 italic">
                    No events recorded in this session.
                  </div>
                ) : (
                  <div className="divide-y divide-border/30">
                    {allAuditEvents.map((evt) => (
                      <div
                        key={evt.id}
                        className="px-4 py-2.5 flex items-start gap-3 hover:bg-secondary/10 transition-colors"
                      >
                        <div className="mt-0.5 shrink-0">
                          {evt.result === "success" && <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />}
                          {evt.result === "blocked" && <XCircle className="h-3.5 w-3.5 text-red-400" />}
                          {evt.result === "warning" && <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />}
                          {evt.result === "info" && <Info className="h-3.5 w-3.5 text-sky-400" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <span className={`text-[9px] font-mono font-bold uppercase ${resultColor(evt.result)}`}>
                              {evt.eventType}
                            </span>
                            <span className="text-[9px] font-mono text-muted-foreground/40 flex items-center gap-1">
                              <Clock className="h-2.5 w-2.5" />
                              {new Date(evt.timestamp).toLocaleTimeString()}
                            </span>
                            <span className="text-[9px] font-mono text-muted-foreground/30 ml-auto">
                              t={evt.logicalTime}
                            </span>
                          </div>
                          <div className={`text-[11px] font-mono truncate ${resultColor(evt.result)}/80`}>
                            {evt.summary}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-border/40 pt-4 text-center">
          <p className="text-[10px] font-mono text-muted-foreground/40 tracking-wide">
            SceptreSpan · Simulator-first · Hardware execution permanently disabled · Research prototype only · Not certified for industrial use
          </p>
        </footer>

      </div>
    </div>
  );
}

// ─── SimCard ─────────────────────────────────────────────────────────────────

interface SimCardProps {
  icon: React.ReactNode;
  name: string;
  deviceId: string;
  active: boolean;
  blockedBy: boolean | undefined;
  updated: boolean | undefined;
  value: string;
  valueColor: string;
  sub: string;
}

function SimCard({ icon, name, deviceId, active, blockedBy, updated, value, valueColor, sub }: SimCardProps) {
  return (
    <motion.div
      animate={
        updated
          ? { scale: [1, 1.03, 1], borderColor: ["rgba(99,102,241,0.3)", "rgba(99,102,241,0.7)", "rgba(99,102,241,0.3)"] }
          : blockedBy
            ? { borderColor: "rgba(239,68,68,0.4)" }
            : { borderColor: "rgba(255,255,255,0.08)" }
      }
      transition={{ duration: 0.6 }}
      className={`rounded-lg border p-3 flex flex-col gap-2 bg-background/40 relative overflow-hidden ${
        blockedBy ? "border-red-500/30 bg-red-500/5" : "border-border/40"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className={`${active && !blockedBy ? "text-primary/70" : "text-muted-foreground/40"}`}>
          {icon}
        </span>
        <div className={`h-1.5 w-1.5 rounded-full ${
          blockedBy ? "bg-red-500" : updated ? "bg-primary animate-pulse" : active ? "bg-emerald-500" : "bg-muted-foreground/30"
        }`} />
      </div>
      <div>
        <div className="text-[10px] font-mono font-semibold text-foreground/80 leading-tight">{name}</div>
        <div className="text-[9px] font-mono text-muted-foreground/40">{deviceId}</div>
      </div>
      <div>
        <div className={`text-sm font-mono font-bold ${valueColor}`}>{value}</div>
        <div className="text-[9px] font-mono text-muted-foreground/40">{sub}</div>
      </div>
      {blockedBy && (
        <div className="absolute top-1.5 right-1.5">
          <XCircle className="h-3 w-3 text-red-400/60" />
        </div>
      )}
    </motion.div>
  );
}
