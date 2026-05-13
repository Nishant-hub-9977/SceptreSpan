import { motion, AnimatePresence } from "framer-motion";
import {
  User, Cpu, Shield, Zap, Radio, CircleDot, ChevronRight,
  Wifi, Thermometer, Camera, ArrowRight, Lock,
} from "lucide-react";
import type { SimulatorState, CommandResponseData } from "@workspace/api-client-react";

interface Props {
  latestRun: CommandResponseData | null;
  isPending: boolean;
  simState: SimulatorState;
  commandText: string;
  highlightDeviceId?: string | null;
}

interface NodeDef {
  id: string;
  label: string;
  sublabel: string;
  icon: React.ReactNode;
  disabled?: boolean;
}

const FLOW_NODES: NodeDef[] = [
  { id: "operator", label: "Operator", sublabel: "Intent", icon: <User className="h-4 w-4" /> },
  { id: "parser", label: "AI Parser", sublabel: "NLP + Mock", icon: <Cpu className="h-4 w-4" /> },
  { id: "gate", label: "Governance", sublabel: "6 Articles", icon: <Shield className="h-4 w-4" /> },
  { id: "simulator", label: "Simulator", sublabel: "Digital Twin", icon: <Zap className="h-4 w-4" /> },
  { id: "adapter", label: "HW Adapter", sublabel: "Gated", icon: <Lock className="h-4 w-4" />, disabled: true },
];

const DEVICE_NODES = [
  { id: "arduino-led-1", label: "Arduino LED", icon: <CircleDot className="h-3.5 w-3.5" />, stateKey: "ledOn" as const },
  { id: "servo-arm-1", label: "Servo Arm", icon: <ChevronRight className="h-3.5 w-3.5" />, stateKey: "servoAngle" as const },
  { id: "esp32-node-1", label: "ESP32 Node", icon: <Wifi className="h-3.5 w-3.5" />, stateKey: "esp32Connected" as const },
  { id: "rpi-1", label: "RPi GPIO", icon: <Radio className="h-3.5 w-3.5" />, stateKey: "gpio4High" as const },
  { id: "temp-sensor-1", label: "Temp Sensor", icon: <Thermometer className="h-3.5 w-3.5" />, stateKey: "temperatureC" as const },
  { id: "cam-pantilt-1", label: "Security Cam", icon: <Camera className="h-3.5 w-3.5" />, stateKey: "cameraMode" as const },
];

function getDeviceStateLabel(dev: typeof DEVICE_NODES[0], simState: SimulatorState): string {
  const v = simState[dev.stateKey];
  if (dev.stateKey === "ledOn") return v ? "ON" : "OFF";
  if (dev.stateKey === "servoAngle") return `${v}°`;
  if (dev.stateKey === "esp32Connected") return v ? "CONNECTED" : "OFFLINE";
  if (dev.stateKey === "gpio4High") return v ? "HIGH" : "LOW";
  if (dev.stateKey === "temperatureC") return `${Number(v).toFixed(1)}°C`;
  if (dev.stateKey === "cameraMode") return String(v).toUpperCase();
  return "—";
}

function getDeviceActive(dev: typeof DEVICE_NODES[0], simState: SimulatorState): boolean {
  const v = simState[dev.stateKey];
  if (dev.stateKey === "ledOn") return Boolean(v);
  if (dev.stateKey === "servoAngle") return Number(v) > 0;
  if (dev.stateKey === "esp32Connected") return Boolean(v);
  if (dev.stateKey === "gpio4High") return Boolean(v);
  if (dev.stateKey === "cameraMode") return String(v) !== "idle";
  return false;
}

export function DeviceTopologyGraph({ latestRun, isPending, simState, highlightDeviceId }: Props) {
  const decision = latestRun?.safetyDecision?.decision;
  const targetId = latestRun?.command?.deviceId ?? null;
  const activeId = highlightDeviceId ?? targetId;

  const isBlocked = decision === "blocked";
  const isReview = decision === "requires-human-review";
  const isApproved = decision === "approved-for-simulation";

  function nodeState(id: string): "idle" | "active" | "blocked" | "review" | "pending" {
    if (isPending) return "pending";
    if (!latestRun) return "idle";
    if (id === "adapter") return isBlocked ? "blocked" : "idle";
    if (id === "operator") return "active";
    if (id === "parser") return isApproved || isReview || isBlocked ? "active" : "idle";
    if (id === "gate") {
      if (isApproved) return "active";
      if (isReview) return "review";
      if (isBlocked) return "blocked";
    }
    if (id === "simulator") return isApproved ? "active" : "idle";
    return "idle";
  }

  function connectorState(fromId: string): "idle" | "active" | "blocked" | "review" | "pending" {
    if (isPending) return "pending";
    if (!latestRun) return "idle";
    const pairs: Record<string, string> = {
      operator: "parser", parser: "gate", gate: "simulator", simulator: "adapter",
    };
    const toId = pairs[fromId];
    const s = nodeState(toId);
    return s === "pending" ? "pending" : s;
  }

  const nodeClasses: Record<string, string> = {
    idle: "border-border/50 bg-card/60 text-muted-foreground",
    active: "border-emerald-700/40 dark:border-emerald-500/40 bg-emerald-700/6 dark:bg-emerald-500/6 text-emerald-700 dark:text-emerald-400",
    blocked: "border-red-500/40 bg-red-500/6 text-red-600 dark:text-red-400",
    review: "border-amber-500/40 bg-amber-500/6 text-amber-700 dark:text-amber-400",
    pending: "border-primary/30 bg-primary/6 text-primary animate-pulse",
  };

  const connClasses: Record<string, string> = {
    idle: "border-border/30",
    active: "border-emerald-700/30 dark:border-emerald-500/30",
    blocked: "border-red-500/30",
    review: "border-amber-500/30",
    pending: "border-primary/30 animate-pulse",
  };

  return (
    <div className="rounded-xl border border-border/40 bg-card/50 px-5 py-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-display font-medium uppercase tracking-widest text-muted-foreground">
            Command Path
          </p>
          <p className="text-[10px] font-mono text-muted-foreground/40 mt-0.5">
            Intent-to-device governance topology
          </p>
        </div>
        {latestRun && (
          <span className={`text-[10px] font-mono px-2 py-1 rounded border ${
            isApproved ? "border-emerald-700/30 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-400" :
            isReview ? "border-amber-500/30 text-amber-700 dark:text-amber-400" :
            "border-red-500/30 text-red-600 dark:text-red-400"
          }`}>
            {isApproved ? "APPROVED" : isReview ? "REVIEW" : "BLOCKED"}
          </span>
        )}
      </div>

      {/* Flow nodes */}
      <div className="flex items-center gap-1 overflow-x-auto pb-1">
        {FLOW_NODES.map((node, i) => {
          const state = nodeState(node.id);
          return (
            <div key={node.id} className="flex items-center gap-1 shrink-0">
              <motion.div
                animate={state === "pending" ? { opacity: [0.5, 1, 0.5] } : { opacity: 1 }}
                transition={{ repeat: Infinity, duration: 1.2 }}
                className={`flex flex-col items-center gap-1 rounded-lg border px-3 py-2 min-w-[76px] ${nodeClasses[state]} ${node.disabled ? "opacity-40" : ""}`}
              >
                <span>{node.icon}</span>
                <span className="text-[10px] font-display font-medium leading-tight text-center">{node.label}</span>
                <span className="text-[9px] font-mono opacity-60">{node.sublabel}</span>
                {node.disabled && (
                  <span className="text-[8px] font-mono border border-current/30 px-1 rounded opacity-50 uppercase">locked</span>
                )}
              </motion.div>
              {i < FLOW_NODES.length - 1 && (
                <div className={`h-px w-5 border-t border-dashed ${connClasses[connectorState(node.id)]}`} />
              )}
            </div>
          );
        })}

        {/* Device node */}
        <div className="flex items-center gap-1 shrink-0">
          <div className={`h-px w-5 border-t border-dashed ${isApproved ? connClasses.active : connClasses.idle}`} />
          <AnimatePresence mode="wait">
            {activeId ? (
              (() => {
                const dev = DEVICE_NODES.find((d) => d.id === activeId);
                if (!dev) return null;
                return (
                  <motion.div
                    key={activeId}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                    className={`flex flex-col items-center gap-1 rounded-lg border px-3 py-2 min-w-[76px] ${
                      isApproved ? nodeClasses.active : isBlocked ? nodeClasses.blocked : nodeClasses.idle
                    }`}
                  >
                    {dev.icon}
                    <span className="text-[10px] font-display font-medium leading-tight text-center">{dev.label}</span>
                    <span className="text-[9px] font-mono opacity-70">{getDeviceStateLabel(dev, simState)}</span>
                  </motion.div>
                );
              })()
            ) : (
              <motion.div
                key="all"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center gap-1 rounded-lg border border-border/30 px-3 py-2 min-w-[76px] text-muted-foreground/40"
              >
                <CircleDot className="h-4 w-4" />
                <span className="text-[10px] font-display font-medium">Device</span>
                <span className="text-[9px] font-mono opacity-60">awaiting</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Device grid */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-1 border-t border-border/30">
        {DEVICE_NODES.map((dev) => {
          const isTarget = activeId === dev.id;
          const isActive = getDeviceActive(dev, simState);
          const stateLabel = getDeviceStateLabel(dev, simState);
          return (
            <div
              key={dev.id}
              className={`rounded-lg border px-2 py-1.5 flex flex-col gap-0.5 transition-all ${
                isTarget && isApproved
                  ? "border-emerald-700/35 dark:border-emerald-500/35 bg-emerald-700/5 dark:bg-emerald-500/5"
                  : isTarget && isBlocked
                    ? "border-red-500/30 bg-red-500/5"
                    : "border-border/30 bg-background/30"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`${isTarget && isApproved ? "text-emerald-700 dark:text-emerald-400" : "text-muted-foreground/50"}`}>
                  {dev.icon}
                </span>
                <span className={`h-1 w-1 rounded-full ${
                  isTarget && isBlocked ? "bg-red-500" :
                  isActive ? "bg-emerald-700 dark:bg-emerald-500" :
                  "bg-muted-foreground/20"
                }`} />
              </div>
              <div className="text-[9px] font-display font-medium text-muted-foreground/70 leading-tight">{dev.label}</div>
              <div className={`text-[9px] font-mono font-bold ${
                isTarget && isApproved ? "text-emerald-700 dark:text-emerald-400" :
                isTarget && isBlocked ? "text-red-600 dark:text-red-400" :
                "text-muted-foreground/50"
              }`}>{stateLabel}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
