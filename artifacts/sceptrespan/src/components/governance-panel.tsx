import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  CheckCircle,
  XCircle,
  AlertTriangle,
  ShieldAlert,
  Cpu,
  ChevronRight,
  Lock,
  Unlock,
} from "lucide-react";

interface ArticleResult {
  article: string;
  status: "pass" | "warning" | "fail";
  reason: string;
}

interface SafetyDecision {
  decision: "approved-for-simulation" | "blocked" | "requires-human-review";
  articleResults: ArticleResult[];
  finalReason: string;
  passCount: number;
  warnCount: number;
  failCount: number;
}

interface DeviceCommand {
  deviceType: string;
  deviceId: string;
  action: string;
  target?: string | null;
  value?: string | null;
  safetyLevel: string;
  explanation: string;
}

interface GovernancePanelProps {
  decision?: SafetyDecision;
  command?: DeviceCommand;
  isPending: boolean;
}

function articleIcon(status: "pass" | "warning" | "fail") {
  if (status === "pass")
    return <CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />;
  if (status === "fail")
    return <XCircle className="h-4 w-4 text-destructive shrink-0" />;
  return <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0" />;
}

function statusBadge(status: "pass" | "warning" | "fail") {
  const base = "text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-sm";
  if (status === "pass")
    return `${base} bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20`;
  if (status === "fail")
    return `${base} bg-destructive/10 text-destructive border border-destructive/20`;
  return `${base} bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20`;
}

export default function GovernancePanel({ decision, command, isPending }: GovernancePanelProps) {
  const isBlocked = decision?.decision === "blocked";
  const isReview = decision?.decision === "requires-human-review";
  const isApproved = decision?.decision === "approved-for-simulation";

  const failedArticles = decision?.articleResults.filter((a) => a.status === "fail") ?? [];
  const warnedArticles = decision?.articleResults.filter((a) => a.status === "warning") ?? [];

  return (
    <div className="border border-border bg-card shadow-sm relative overflow-hidden">
      {/* Subtle background tint based on verdict */}
      {isApproved && (
        <div className="absolute inset-0 bg-emerald-500/[0.02] pointer-events-none z-0" />
      )}
      {isBlocked && (
        <div className="absolute inset-0 bg-red-500/[0.02] pointer-events-none z-0" />
      )}
      {isReview && (
        <div className="absolute inset-0 bg-amber-500/[0.02] pointer-events-none z-0" />
      )}

      {/* Header */}
      <div className="border-b border-border/60 px-5 py-4 bg-secondary/30 relative z-10 flex items-center gap-2">
        <Shield className="h-4 w-4 text-muted-foreground/70" />
        <span className="text-[11px] font-display font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Governance Assessment
        </span>
      </div>

      {/* Verdict banner */}
      {decision && (
        <div
          className={`px-5 py-3 border-b border-border/40 flex items-center gap-3 relative z-10 ${
            isBlocked
              ? "bg-destructive/8"
              : isReview
              ? "bg-amber-500/8"
              : "bg-emerald-500/8"
          }`}
        >
          <div
            className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${
              isBlocked
                ? "bg-destructive/15"
                : isReview
                ? "bg-amber-500/15"
                : "bg-emerald-500/15"
            }`}
          >
            {isBlocked && <ShieldAlert className="h-4 w-4 text-destructive" />}
            {isReview && <AlertTriangle className="h-4 w-4 text-amber-500" />}
            {isApproved && <CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />}
          </div>
          <div className="flex-1 min-w-0">
            <div
              className={`text-[11px] font-mono font-bold tracking-[0.12em] uppercase ${
                isBlocked
                  ? "text-destructive"
                  : isReview
                  ? "text-amber-600 dark:text-amber-400"
                  : "text-emerald-700 dark:text-emerald-400"
              }`}
            >
              {isBlocked
                ? "Blocked by Governance"
                : isReview
                ? "Pending Human Review"
                : "Approved for Simulation"}
            </div>
            <div className="text-[10px] text-muted-foreground/60 mt-0.5 leading-snug">
              {decision.finalReason}
            </div>
          </div>
          <div className="shrink-0 flex items-center gap-1.5">
            {isBlocked ? (
              <Lock className="h-3.5 w-3.5 text-destructive/60" />
            ) : (
              <Unlock className="h-3.5 w-3.5 text-emerald-500/60" />
            )}
            <span className="text-[9px] font-mono text-muted-foreground/50">
              {decision.passCount} / {decision.articleResults.length} pass
            </span>
          </div>
        </div>
      )}

      {/* Article results */}
      <div className="p-5 relative z-10 overflow-y-auto max-h-[400px]">
        {isPending ? (
          <div className="space-y-4 animate-pulse">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="h-4 w-4 rounded-full bg-secondary/60 shrink-0" />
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
                  className="flex items-start gap-3 py-3.5"
                >
                  {articleIcon(art.status)}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[11px] font-mono font-semibold text-foreground/85 leading-tight">
                        {art.article}
                      </span>
                      <span className={statusBadge(art.status)}>
                        {art.status}
                      </span>
                    </div>
                    <div className="text-[10px] text-muted-foreground/65 leading-snug">
                      {art.reason}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Failed articles summary (for blocked commands) */}
            {isBlocked && failedArticles.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="pt-3 pb-1"
              >
                <div className="text-[10px] font-mono font-bold text-destructive/80 uppercase tracking-wider mb-1.5">
                  Failed Articles
                </div>
                <div className="space-y-1.5">
                  {failedArticles.map((art) => (
                    <div
                      key={art.article}
                      className="flex items-start gap-2 text-[10px] font-mono text-muted-foreground/70 bg-destructive/5 border border-destructive/10 px-2.5 py-1.5 rounded"
                    >
                      <XCircle className="h-3 w-3 text-destructive/60 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-destructive/80">{art.article}:</strong>{" "}
                        {art.reason}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Warning articles summary */}
            {warnedArticles.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="pt-3 pb-1"
              >
                <div className="text-[10px] font-mono font-bold text-amber-600/80 dark:text-amber-400/80 uppercase tracking-wider mb-1.5">
                  Warnings
                </div>
                <div className="space-y-1.5">
                  {warnedArticles.map((art) => (
                    <div
                      key={art.article}
                      className="flex items-start gap-2 text-[10px] font-mono text-muted-foreground/70 bg-amber-500/5 border border-amber-500/10 px-2.5 py-1.5 rounded"
                    >
                      <AlertTriangle className="h-3 w-3 text-amber-500/60 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-amber-600/80 dark:text-amber-400/80">{art.article}:</strong>{" "}
                        {art.reason}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        ) : (
          <div className="flex items-center justify-center min-h-[220px] text-[11px] font-mono text-muted-foreground/45 italic text-center px-4 leading-relaxed">
            Article assessment will appear after submitting a command to governance.
          </div>
        )}
      </div>

      {/* Parsed command — collapsible */}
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
  );
}
