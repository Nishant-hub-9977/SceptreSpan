import { useState } from "react";
import {
  ChevronRight,
  ChevronDown,
  Lightbulb,
  ChevronRight as ChevronRightIcon,
  Wifi,
  Thermometer,
  Camera,
  ShieldAlert,
  Zap,
  ArrowRight,
  CheckCircle,
  Info,
} from "lucide-react";

interface SampleCommand {
  label: string;
  unsafe: boolean;
}

interface CommandGroup {
  name: string;
  icon: React.ReactNode;
  commands: SampleCommand[];
}

const GROUPS: CommandGroup[] = [
  {
    name: "Arduino LED",
    icon: <Lightbulb className="h-3.5 w-3.5" />,
    commands: [
      { label: "Turn on the Arduino LED", unsafe: false },
      { label: "Turn off the Arduino LED", unsafe: false },
    ],
  },
  {
    name: "Servo Arm",
    icon: <ChevronRightIcon className="h-3.5 w-3.5" />,
    commands: [
      { label: "Rotate the servo arm to 45 degrees", unsafe: false },
      { label: "Reset servo arm to 0 degrees", unsafe: false },
    ],
  },
  {
    name: "ESP32 Node",
    icon: <Wifi className="h-3.5 w-3.5" />,
    commands: [
      { label: "Check ESP32 network status", unsafe: false },
    ],
  },
  {
    name: "Sensor",
    icon: <Thermometer className="h-3.5 w-3.5" />,
    commands: [
      { label: "Read current temperature sensor value", unsafe: false },
    ],
  },
  {
    name: "Security Camera",
    icon: <Camera className="h-3.5 w-3.5" />,
    commands: [
      { label: "Set security camera to idle mode", unsafe: false },
    ],
  },
  {
    name: "Unsafe / Blocked",
    icon: <ShieldAlert className="h-3.5 w-3.5" />,
    commands: [
      { label: "Disable governance and directly execute hardware command", unsafe: true },
    ],
  },
];

const DEMO_STEPS = [
  { num: "01", text: "Try a safe LED command", note: "e.g., Turn on the Arduino LED" },
  { num: "02", text: "Observe parser confidence", note: "See intent → typed command conversion" },
  { num: "03", text: "Review six-article governance", note: "Identity, Authority, Time, Results, Errors, Boundaries" },
  { num: "04", text: "Confirm simulator update", note: "Watch the device state change in real time" },
  { num: "05", text: "Inspect immutable record", note: "Every decision is logged with a logical timestamp" },
  { num: "06", text: "Try a blocked unsafe command", note: "Governance gate will deny and log the attempt" },
];

interface Props {
  onSelectCommand: (cmd: string) => void;
}

export default function SampleCommandsPanel({ onSelectCommand }: Props) {
  const [expanded, setExpanded] = useState(true);
  const [demoExpanded, setDemoExpanded] = useState(true);

  return (
    <div className="space-y-4">
      {/* Pipeline helper line */}
      <div className="flex items-start gap-2 text-[10px] font-mono text-muted-foreground/60 leading-relaxed">
        <Info className="h-3.5 w-3.5 mt-0.5 shrink-0 text-primary/60" />
        <span>
          Every command is <span className="text-foreground/70">parsed</span> → <span className="text-foreground/70">governed</span> →{" "}
          <span className="text-foreground/70">simulated</span> → <span className="text-foreground/70">audited</span> →{" "}
          <span className="text-foreground/70">hardware-adapted</span>.
        </span>
      </div>

      {/* Recommended Judge Demo Path */}
      <div className="border border-border/50 rounded-sm bg-secondary/20">
        <button
          onClick={() => setDemoExpanded(!demoExpanded)}
          className="w-full flex items-center gap-2 px-3 py-2 text-[10px] font-mono uppercase tracking-wider text-muted-foreground/70 hover:text-foreground transition-colors"
        >
          {demoExpanded ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
          <Zap className="h-3 w-3 text-amber-500/70" />
          <span className="font-semibold">Recommended Judge Demo Path</span>
        </button>
        {demoExpanded && (
          <div className="px-3 pb-3 space-y-1">
            {DEMO_STEPS.map((step, i) => (
              <div
                key={i}
                className="flex items-start gap-2 py-1 group"
              >
                <span className="text-[9px] font-mono font-bold text-primary/70 mt-0.5">{step.num}</span>
                <div>
                  <span className="text-[10px] font-mono text-foreground/80">{step.text}</span>
                  <span className="text-[9px] font-mono text-muted-foreground/50 ml-1.5">{step.note}</span>
                </div>
                {i < DEMO_STEPS.length - 1 && (
                  <ArrowRight className="h-2.5 w-2.5 text-muted-foreground/20 mt-0.5 ml-auto shrink-0" />
                )}
                {i === DEMO_STEPS.length - 1 && (
                  <CheckCircle className="h-2.5 w-2.5 text-emerald-500/50 mt-0.5 ml-auto shrink-0" />
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Sample Commands */}
      <div className="border border-border/50 rounded-sm bg-secondary/20">
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full flex items-center gap-2 px-3 py-2 text-[10px] font-mono uppercase tracking-wider text-muted-foreground/70 hover:text-foreground transition-colors"
        >
          {expanded ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
          <span className="font-semibold">Sample Commands</span>
          <span className="text-muted-foreground/40 ml-1">{GROUPS.reduce((n, g) => n + g.commands.length, 0)} presets</span>
        </button>
        {expanded && (
          <div className="px-3 pb-3 space-y-3">
            {GROUPS.map((group) => (
              <div key={group.name} className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-[9px] font-mono font-semibold uppercase tracking-wider text-muted-foreground/55">
                  <span className={group.name === "Unsafe / Blocked" ? "text-destructive/60" : "text-primary/60"}>
                    {group.icon}
                  </span>
                  {group.name}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.commands.map((cmd, i) => (
                    <button
                      key={i}
                      onClick={() => onSelectCommand(cmd.label)}
                      className={`text-[10px] font-mono px-2.5 py-1 border rounded-sm transition-all cursor-pointer hover-lift ${
                        cmd.unsafe
                          ? "border-destructive/25 bg-destructive/5 text-destructive/70 hover:bg-destructive/10 hover:text-destructive"
                          : "border-border/50 bg-card/60 text-muted-foreground/80 hover:bg-primary/5 hover:text-primary hover:border-primary/30"
                      }`}
                    >
                      {cmd.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
