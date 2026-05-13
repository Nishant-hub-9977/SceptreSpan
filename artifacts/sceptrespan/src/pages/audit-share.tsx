import { useEffect, useState } from "react";
import { useParams } from "wouter";
import {
  Database,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Info,
  Clock,
  ChevronDown,
  ChevronUp,
  Activity,
  Shield,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useTheme } from "@/lib/theme";

interface AuditEvent {
  id: string;
  logicalTime: number;
  timestamp: string;
  eventType: string;
  commandId: string | null;
  summary: string;
  result: "success" | "blocked" | "warning" | "info";
  details?: Record<string, unknown>;
}

interface ShareData {
  events: AuditEvent[];
  createdAt: string;
  expiresAt: string;
}

function auditResultColor(result: AuditEvent["result"]) {
  if (result === "success") return "text-emerald-700 dark:text-emerald-400";
  if (result === "blocked") return "text-red-600 dark:text-red-400";
  if (result === "warning") return "text-amber-600 dark:text-amber-400";
  return "text-sky-600 dark:text-sky-400";
}

function AuditEventRow({
  evt,
  expanded,
  onToggle,
}: {
  evt: AuditEvent;
  expanded: boolean;
  onToggle: () => void;
}) {
  const hasDetails = evt.details && Object.keys(evt.details).length > 0;
  const color = auditResultColor(evt.result);

  return (
    <div className="hover:bg-secondary/10 transition-colors">
      <button
        className="w-full px-4 py-2.5 flex items-start gap-3 text-left"
        onClick={hasDetails ? onToggle : undefined}
      >
        <div className="mt-0.5 shrink-0">
          {evt.result === "success" && (
            <CheckCircle className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
          )}
          {evt.result === "blocked" && (
            <XCircle className="h-3.5 w-3.5 text-red-600 dark:text-red-400" />
          )}
          {evt.result === "warning" && (
            <AlertTriangle className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
          )}
          {evt.result === "info" && (
            <Info className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className={`text-[9px] font-mono font-bold uppercase ${color}`}>
              {evt.eventType}
            </span>
            <span className="text-[9px] font-mono text-muted-foreground/40 flex items-center gap-1">
              <Clock className="h-2.5 w-2.5" />
              {new Date(evt.timestamp).toLocaleTimeString()}
            </span>
            <span className="text-[9px] font-mono text-muted-foreground/30 ml-auto">
              T={evt.logicalTime}
            </span>
          </div>
          <div className={`text-[11px] font-mono truncate ${color} opacity-80`}>
            {evt.summary}
          </div>
        </div>
        {hasDetails && (
          <div className="shrink-0 text-muted-foreground/40 mt-0.5">
            {expanded ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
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
            <pre className="px-12 pb-3 text-[10px] font-mono text-muted-foreground/60 bg-secondary/30">
              {JSON.stringify(evt.details, null, 2)}
            </pre>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function AuditShare() {
  useTheme();
  const params = useParams<{ token: string }>();
  const token = params.token;

  const [shareData, setShareData] = useState<ShareData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [expandedEvt, setExpandedEvt] = useState<string | null>(null);

  useEffect(() => {
    if (!token) {
      setError("Invalid link — no token provided.");
      setLoading(false);
      return;
    }

    fetch(`/api/audit/share/${token}`)
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok || !json.ok) {
          const msg =
            res.status === 410
              ? "This share link has expired (links are valid for 24 hours)."
              : res.status === 404
                ? "Share link not found. It may have been revoked or never existed."
                : json?.error?.message ?? "Failed to load audit trail.";
          setError(msg);
        } else {
          setShareData(json.data);
        }
      })
      .catch(() => setError("Failed to load audit trail. Please check your connection."))
      .finally(() => setLoading(false));
  }, [token]);

  const events: AuditEvent[] = shareData?.events ?? [];
  const successCount = events.filter((e) => e.result === "success").length;
  const blockedCount = events.filter((e) => e.result === "blocked").length;
  const warningCount = events.filter((e) => e.result === "warning").length;

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <span className="h-6 w-6 rounded-full border-2 border-emerald-500/30 border-t-emerald-400 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">

        <header className="space-y-2 border-b border-border/60 pb-5">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center h-8 w-8 rounded border border-primary/30 bg-primary/10">
              <Activity className="h-4 w-4 text-primary" />
            </div>
            <h1 className="text-xl font-semibold tracking-[-0.02em] font-display">
              SceptreSpan
            </h1>
          </div>
          <div className="flex items-center gap-2 pl-11">
            <Shield className="h-3.5 w-3.5 text-muted-foreground/50" />
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
              Read-Only Audit Trail
            </p>
            <Badge className="bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20 font-mono text-[9px] uppercase tracking-widest">
              Shared View
            </Badge>
          </div>
          {shareData && (
            <p className="text-[10px] font-mono text-muted-foreground/40 pl-11">
              Captured {new Date(shareData.createdAt).toLocaleString()} · Expires{" "}
              {new Date(shareData.expiresAt).toLocaleString()}
            </p>
          )}
        </header>

        {error ? (
          <Card className="border-red-500/30 bg-red-500/5">
            <CardContent className="p-6 flex items-start gap-3">
              <XCircle className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-mono font-semibold text-red-400">
                  Unable to load audit trail
                </p>
                <p className="text-xs font-mono text-muted-foreground mt-1">{error}</p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-lg border border-border/40 bg-card/60 px-3 py-2.5 flex flex-col gap-0.5">
                <div className="text-lg font-mono font-bold text-foreground leading-none">
                  {events.length}
                </div>
                <div className="text-[10px] font-mono text-muted-foreground/55 uppercase tracking-wider">
                  Total Events
                </div>
              </div>
              <div className="rounded-lg border border-border/40 bg-card/60 px-3 py-2.5 flex flex-col gap-0.5">
                <div className="text-lg font-mono font-bold text-emerald-700 dark:text-emerald-400 leading-none">
                  {successCount}
                </div>
                <div className="text-[10px] font-mono text-muted-foreground/55 uppercase tracking-wider">
                  Approved
                </div>
              </div>
              <div className="rounded-lg border border-border/40 bg-card/60 px-3 py-2.5 flex flex-col gap-0.5">
                <div className="text-lg font-mono font-bold text-red-600 dark:text-red-400 leading-none">
                  {blockedCount}
                </div>
                <div className="text-[10px] font-mono text-muted-foreground/55 uppercase tracking-wider">
                  Blocked
                </div>
              </div>
            </div>

            <Card className="border-border bg-card">
              <CardHeader className="border-b border-border/50 py-3 px-4 flex flex-row items-center">
                <CardTitle className="text-xs font-display font-medium uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <Database className="h-3.5 w-3.5" /> Audit Events
                  {events.length > 0 && (
                    <span className="text-[10px] bg-secondary px-1.5 py-0.5 rounded font-mono text-muted-foreground">
                      {events.length} events
                    </span>
                  )}
                </CardTitle>
                {warningCount > 0 && (
                  <span className="ml-auto text-[10px] font-mono text-amber-600 dark:text-amber-400">
                    {warningCount} warning{warningCount > 1 ? "s" : ""}
                  </span>
                )}
              </CardHeader>
              <CardContent className="p-0 max-h-[600px] overflow-y-auto">
                {events.length === 0 ? (
                  <div className="p-10 text-center text-xs font-mono text-muted-foreground/35 italic">
                    No events in this audit trail snapshot.
                  </div>
                ) : (
                  <div className="divide-y divide-border/25">
                    {events.map((evt) => (
                      <AuditEventRow
                        key={evt.id}
                        evt={evt}
                        expanded={expandedEvt === evt.id}
                        onToggle={() =>
                          setExpandedEvt(expandedEvt === evt.id ? null : evt.id)
                        }
                      />
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </>
        )}

        <footer className="border-t border-border/40 pt-4 text-center">
          <p className="text-[10px] font-mono text-muted-foreground/35 tracking-wide">
            SceptreSpan · Read-only shared view · No controls available · Research prototype only
          </p>
        </footer>
      </div>
    </div>
  );
}
