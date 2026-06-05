import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Copy,
  Download,
  Share2,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Info,
  Clock,
  ChevronDown,
  ChevronUp,
  Lock,
  Unlock,
  Cpu,
  Shield,
  Zap,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export type AuditEventResult = "success" | "blocked" | "warning" | "info";
export type AuditEventEventType =
  | "COMMAND_RECEIVED"
  | "COMMAND_PARSED"
  | "PARSER_FALLBACK_USED"
  | "SAFETY_EVALUATED"
  | "COMMAND_BLOCKED"
  | "HUMAN_REVIEW_REQUIRED"
  | "SIMULATION_STARTED"
  | "SIMULATION_COMPLETED"
  | "STATE_CHANGED"
  | "SESSION_CLEARED"
  | "ERROR_RECORDED";

export interface AuditEvent {
  id: string;
  logicalTime: number;
  timestamp: string;
  eventType: AuditEventEventType;
  commandId?: string | null;
  summary: string;
  result: AuditEventResult;
  details?: Record<string, unknown>;
}

function auditResultColor(result: AuditEventResult) {
  if (result === "success") return "text-emerald-700 dark:text-emerald-400";
  if (result === "blocked") return "text-red-600 dark:text-red-400";
  if (result === "warning") return "text-amber-600 dark:text-amber-400";
  return "text-sky-600 dark:text-sky-400";
}

function auditResultIcon(result: AuditEventResult) {
  const cls = "h-3.5 w-3.5 shrink-0";
  if (result === "success") return <CheckCircle className={`${cls} text-emerald-600 dark:text-emerald-400`} />;
  if (result === "blocked") return <XCircle className={`${cls} text-red-500`} />;
  if (result === "warning") return <AlertTriangle className={`${cls} text-amber-500`} />;
  return <Info className={`${cls} text-sky-500`} />;
}

function eventTypeLabel(type: AuditEventEventType) {
  const labels: Record<string, string> = {
    COMMAND_RECEIVED: "Received",
    COMMAND_PARSED: "Parsed",
    PARSER_FALLBACK_USED: "Fallback",
    SAFETY_EVALUATED: "Governance",
    COMMAND_BLOCKED: "Blocked",
    HUMAN_REVIEW_REQUIRED: "Review",
    SIMULATION_STARTED: "Sim Start",
    SIMULATION_COMPLETED: "Sim Complete",
    STATE_CHANGED: "State Change",
    SESSION_CLEARED: "Cleared",
    ERROR_RECORDED: "Error",
  };
  return labels[type] ?? type;
}

function eventTypeIcon(type: AuditEventEventType) {
  const cls = "h-3 w-3";
  if (type === "COMMAND_RECEIVED") return <Zap className={cls} />;
  if (type === "COMMAND_PARSED") return <Cpu className={cls} />;
  if (type === "SAFETY_EVALUATED") return <Shield className={cls} />;
  if (type === "COMMAND_BLOCKED") return <Lock className={cls} />;
  if (type === "SIMULATION_COMPLETED") return <CheckCircle className={cls} />;
  if (type === "STATE_CHANGED") return <Zap className={cls} />;
  return <Info className={cls} />;
}

// ─── Audit Event Row (enriched) ────────────────────────────────────────────

interface AuditEventRowProps {
  evt: AuditEvent;
  expanded: boolean;
  onToggle: () => void;
}

function AuditEventRow({ evt, expanded, onToggle }: AuditEventRowProps) {
  const hasDetails = evt.details && Object.keys(evt.details).length > 0;
  const color = auditResultColor(evt.result);
  const isBlocked = evt.result === "blocked";

  return (
    <div className="hover:bg-secondary/10 transition-colors">
      <button
        className="w-full px-4 py-2.5 flex items-start gap-3 text-left"
        onClick={hasDetails ? onToggle : undefined}
      >
        <div className="shrink-0 mt-0.5">
          {auditResultIcon(evt.result)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className={`text-[9px] font-mono font-bold uppercase ${color}`}>
              {eventTypeLabel(evt.eventType)}
            </span>
            <span className="text-[9px] font-mono text-muted-foreground/50 flex items-center gap-1">
              <Clock className="h-2.5 w-2.5" />
              {new Date(evt.timestamp).toLocaleTimeString()}
            </span>
            <span className="text-[9px] font-mono text-muted-foreground/40 ml-auto">
              T={evt.logicalTime}
            </span>
          </div>
          <div className={`text-[11px] font-mono truncate ${color}`}>{evt.summary}</div>
          {isBlocked && (
            <div className="mt-1 text-[9px] font-mono text-destructive/70 bg-destructive/5 border border-destructive/10 px-1.5 py-0.5 rounded inline-flex items-center gap-1">
              <Lock className="h-2.5 w-2.5" />
              Hardware adapter remained locked — command never reached physical layer
            </div>
          )}
          {evt.eventType === "SIMULATION_COMPLETED" && (
            <div className="mt-1 text-[9px] font-mono text-emerald-600/70 dark:text-emerald-400/70 bg-emerald-500/5 border border-emerald-500/10 px-1.5 py-0.5 rounded inline-flex items-center gap-1">
              <Unlock className="h-2.5 w-2.5" />
              Simulator state updated — hardware gate still closed
            </div>
          )}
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
            <div className="px-4 pb-3">
              <pre className="text-[10px] font-mono text-muted-foreground/65 bg-secondary/30 p-3 rounded overflow-x-auto">
                {JSON.stringify(evt.details, null, 2)}
              </pre>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Full Audit Record Component ───────────────────────────────────────────

interface AuditRecordProps {
  events: AuditEvent[];
  onCopy?: () => void;
  onExport?: () => void;
  onShare?: () => void;
  onClear?: () => void;
  copied?: boolean;
  expandedEvt: string | null;
  onToggleEvt: (id: string) => void;
}

export default function AuditRecord({
  events,
  onCopy,
  onExport,
  onShare,
  onClear,
  copied,
  expandedEvt,
  onToggleEvt,
}: AuditRecordProps) {
  const [showJson, setShowJson] = useState(false);

  const handleCopyJson = async () => {
    const payload = buildAuditPayload(events);
    await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    if (onCopy) onCopy();
  };

  const handleDownloadJson = () => {
    const payload = buildAuditPayload(events);
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sceptrespan_audit_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    if (onExport) onExport();
  };

  return (
    <div className="border border-border bg-card shadow-sm">
      {/* Ledger header */}
      <div className="border-b border-border/60 px-5 py-4 flex items-center justify-between bg-secondary/30">
        <div className="flex items-center gap-2.5">
          <FileText className="h-4 w-4 text-muted-foreground/70" strokeWidth={1.5} />
          <span className="text-[11px] font-display font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Immutable Record
          </span>
          {events.length > 0 && (
            <span className="text-[9px] bg-secondary border border-border/40 px-1.5 py-0.5 font-mono text-muted-foreground/60">
              {events.length} events
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopyJson}
            className="h-6 text-[10px] font-mono gap-1 text-muted-foreground/55 hover:text-foreground"
            disabled={events.length === 0}
          >
            <Copy className="h-2.5 w-2.5" />
            {copied ? "Copied" : "Copy JSON"}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleDownloadJson}
            className="h-6 text-[10px] font-mono gap-1 text-muted-foreground/55 hover:text-foreground"
            disabled={events.length === 0}
          >
            <Download className="h-2.5 w-2.5" />
            Download JSON
          </Button>
          {onShare && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onShare}
              className="h-6 text-[10px] font-mono gap-1 text-primary/45 hover:text-primary"
              disabled={events.length === 0}
            >
              <Share2 className="h-2.5 w-2.5" /> Share
            </Button>
          )}
          {onClear && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClear}
              className="h-6 text-[10px] font-mono gap-1 text-muted-foreground/45 hover:text-destructive"
              disabled={events.length === 0}
            >
              <Trash2 className="h-2.5 w-2.5" />
            </Button>
          )}
        </div>
      </div>

      {/* Ledger entries */}
      <div className="max-h-[480px] overflow-y-auto">
        {events.length === 0 ? (
          <div className="py-16 text-center text-[11px] font-mono text-muted-foreground/40 italic">
            No records yet. Submit a command to begin.
          </div>
        ) : (
          <div className="divide-y divide-border/20">
            {events.map((evt) => (
              <AuditEventRow
                key={evt.id}
                evt={evt}
                expanded={expandedEvt === evt.id}
                onToggle={() => onToggleEvt(evt.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Full JSON preview toggle */}
      {events.length > 0 && (
        <div className="border-t border-border/40 px-5 py-2 bg-secondary/20">
          <button
            onClick={() => setShowJson(!showJson)}
            className="text-[10px] font-mono text-muted-foreground/50 hover:text-muted-foreground/70 transition-colors flex items-center gap-1"
          >
            {showJson ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
            {showJson ? "Hide" : "Show"} full audit JSON
          </button>
          <AnimatePresence>
            {showJson && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <pre className="mt-2 text-[10px] font-mono text-muted-foreground/55 bg-secondary/30 p-3 rounded overflow-x-auto max-h-[300px] overflow-y-auto">
                  {JSON.stringify(buildAuditPayload(events), null, 2)}
                </pre>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

// ─── Build structured audit payload ─────────────────────────────────────────

function buildAuditPayload(events: AuditEvent[]) {
  const latestCommand = events.find((e) => e.eventType === "COMMAND_RECEIVED");
  const latestParsed = events.find((e) => e.eventType === "COMMAND_PARSED");
  const latestGovernance = events.find((e) => e.eventType === "SAFETY_EVALUATED");
  const latestBlocked = events.find((e) => e.eventType === "COMMAND_BLOCKED");
  const latestSim = events.find((e) => e.eventType === "SIMULATION_COMPLETED");
  const latestState = events.find((e) => e.eventType === "STATE_CHANGED");

  const governance = latestGovernance?.details as Record<string, unknown> | undefined;
  const parsed = latestParsed?.details as Record<string, unknown> | undefined;
  const sim = latestSim?.details as Record<string, unknown> | undefined;

  return {
    metadata: {
      generatedAt: new Date().toISOString(),
      eventCount: events.length,
      system: "SceptreSpan Governed AI Command Bridge",
      version: "0.4.0",
    },
    pipeline: {
      commandReceived: latestCommand
        ? {
            text: latestCommand.summary,
            timestamp: latestCommand.timestamp,
            logicalTime: latestCommand.logicalTime,
          }
        : null,
      parsed: parsed
        ? {
            deviceType: parsed.deviceType,
            action: parsed.action,
            safetyLevel: parsed.safetyLevel,
            simulatorSupported: parsed.simulatorSupported,
          }
        : null,
      governance: governance
        ? {
            decision: governance.decision,
            passCount: governance.passCount,
            warnCount: governance.warnCount,
            failCount: governance.failCount,
            failedArticles: governance.failedArticles,
          }
        : null,
      blocked: latestBlocked
        ? {
            reason: latestBlocked.summary,
            hardwareLocked: true,
          }
        : null,
      simulation: sim
        ? {
            simulatorState: sim.simulatorState,
            completed: true,
          }
        : null,
      stateUpdate: latestState
        ? {
            summary: latestState.summary,
          }
        : null,
      hardwareGated: latestBlocked ? true : latestSim ? true : false,
    },
    events,
  };
}
