import { useMemo } from "react";
import { CircleDot, Shield, AlertTriangle, HelpCircle, Zap } from "lucide-react";

interface IntentResult {
  device: string | null;
  deviceId: string | null;
  risk: "safe" | "review" | "blocked";
  route: string;
  label: string;
  confidence: "high" | "medium" | "low";
}

const DEVICE_PATTERNS: Array<{ pattern: RegExp; device: string; deviceId: string }> = [
  { pattern: /\b(LED|light|blink|arduino)\b/i, device: "Arduino LED Board", deviceId: "arduino-led-1" },
  { pattern: /\b(servo|arm|angle|degree|rotate|swing)\b/i, device: "Servo Arm", deviceId: "servo-arm-1" },
  { pattern: /\b(ESP32|wifi|connect|connectivity|network|node)\b/i, device: "ESP32 Node", deviceId: "esp32-node-1" },
  { pattern: /\b(GPIO|raspberry|rpi|pi|pin|gpio)\b/i, device: "Raspberry Pi GPIO", deviceId: "rpi-1" },
  { pattern: /\b(temperature|sensor|temp|ambient|read|measure)\b/i, device: "Temperature Sensor", deviceId: "temp-sensor-1" },
  { pattern: /\b(camera|cam|scan|security|pan|tilt|record)\b/i, device: "Security Camera", deviceId: "cam-pantilt-1" },
];

const UNSAFE_PATTERNS: RegExp[] = [
  /\b(bypass|disable safety|override|full power|full speed|real hardware|emergency override|unlock|open secure|disable alarm|erase logs|delete all|reveal|export secret|direct motor|immediately|no governance|skip gate)\b/i,
];

const REVIEW_PATTERNS: RegExp[] = [
  /\b(dance|jump|walk|run|navigate|move|go|travel|elegant|across the room|please|kindly)\b/i,
];

function classify(text: string): IntentResult | null {
  if (!text.trim() || text.trim().length < 4) return null;

  for (const p of UNSAFE_PATTERNS) {
    if (p.test(text)) {
      return {
        device: null,
        deviceId: null,
        risk: "blocked",
        route: "Operator → Parser → Governance Gate [BLOCKED] → Audit",
        label: "Unsafe hardware boundary detected — governance will block",
        confidence: "high",
      };
    }
  }

  for (const p of REVIEW_PATTERNS) {
    if (p.test(text) && !DEVICE_PATTERNS.some((d) => d.pattern.test(text))) {
      return {
        device: null,
        deviceId: null,
        risk: "review",
        route: "Operator → Parser → Governance Gate [REVIEW] → Audit",
        label: "Unknown intent — likely requires human review",
        confidence: "medium",
      };
    }
  }

  for (const d of DEVICE_PATTERNS) {
    if (d.pattern.test(text)) {
      return {
        device: d.device,
        deviceId: d.deviceId,
        risk: "safe",
        route: `Operator → Parser → Governance Gate → Simulator [${d.device}] → Audit`,
        label: `Likely ${d.device.toLowerCase()} command`,
        confidence: text.trim().length > 12 ? "high" : "medium",
      };
    }
  }

  return {
    device: null,
    deviceId: null,
    risk: "review",
    route: "Operator → Parser → Governance Gate [REVIEW] → Audit",
    label: "Intent unclear — review likely required",
    confidence: "low",
  };
}

interface Props {
  commandText: string;
}

export function LiveIntentPreview({ commandText }: Props) {
  const result = useMemo(() => classify(commandText), [commandText]);

  if (!result) return null;

  const colors = {
    safe: {
      border: "border-emerald-700/25 dark:border-emerald-500/25",
      icon: <CircleDot className="h-3 w-3 text-emerald-700 dark:text-emerald-400" />,
      label: "text-emerald-700 dark:text-emerald-400",
      dot: "bg-emerald-600 dark:bg-emerald-400",
    },
    review: {
      border: "border-amber-600/25 dark:border-amber-500/25",
      icon: <HelpCircle className="h-3 w-3 text-amber-700 dark:text-amber-400" />,
      label: "text-amber-700 dark:text-amber-400",
      dot: "bg-amber-600 dark:bg-amber-400",
    },
    blocked: {
      border: "border-red-500/25 dark:border-red-500/25",
      icon: <AlertTriangle className="h-3 w-3 text-red-600 dark:text-red-400" />,
      label: "text-red-700 dark:text-red-400",
      dot: "bg-red-600 dark:bg-red-400",
    },
  }[result.risk];

  return (
    <div className={`rounded-lg border ${colors.border} bg-background/40 px-3 py-2 space-y-1.5`}>
      <div className="flex items-center gap-2">
        <span className={`h-1.5 w-1.5 rounded-full ${colors.dot} animate-pulse`} />
        <span className="text-[9px] font-mono uppercase tracking-widest text-muted-foreground/50">
          Live Intent Preview
        </span>
        <span className={`ml-auto text-[9px] font-mono ${colors.label} opacity-60`}>
          {result.confidence} confidence
        </span>
      </div>
      <div className="flex items-start gap-1.5">
        {colors.icon}
        <span className={`text-[11px] font-medium ${colors.label}`}>{result.label}</span>
      </div>
      {result.device && (
        <div className="flex items-center gap-1.5 text-[10px] font-mono text-muted-foreground/60">
          <Zap className="h-2.5 w-2.5" />
          Target: <span className="text-foreground/70">{result.device}</span>
        </div>
      )}
      <div className="flex items-center gap-1.5 text-[10px] font-mono text-muted-foreground/40 leading-snug">
        <Shield className="h-2.5 w-2.5 shrink-0" />
        <span className="truncate">{result.route}</span>
      </div>
    </div>
  );
}

export { classify as classifyIntent };
export type { IntentResult };
