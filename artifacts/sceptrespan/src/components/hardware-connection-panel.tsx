import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CircleDot, ChevronRight, Wifi, Radio, Thermometer, Camera,
  Shield, CheckCircle, Lock, Unplug, Activity, Signal,
  AlertTriangle, RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { SimulatorState } from "@workspace/api-client-react";

interface Props {
  simState: SimulatorState;
  onAuditEvent?: (eventType: string, summary: string) => void;
}

type DeviceClass = {
  id: string;
  label: string;
  icon: React.ReactNode;
  protocol: string;
};

type ConnectionMode = "virtual" | "demo-feed";

interface ConnectionState {
  connected: boolean;
  mode: ConnectionMode;
  deviceClass: DeviceClass | null;
  sessionId: string;
  heartbeat: number;
  latencyMs: number;
  packetCount: number;
  adapterLocked: boolean;
}

const DEVICE_CLASSES: DeviceClass[] = [
  { id: "arduino-led-1", label: "Arduino / LED Board", icon: <CircleDot className="h-4 w-4" />, protocol: "Serial/USB" },
  { id: "esp32-node-1", label: "ESP32 Node", icon: <Wifi className="h-4 w-4" />, protocol: "Wi-Fi / MQTT" },
  { id: "rpi-1", label: "Raspberry Pi GPIO", icon: <Radio className="h-4 w-4" />, protocol: "GPIO / SSH" },
  { id: "servo-arm-1", label: "Servo Controller", icon: <ChevronRight className="h-4 w-4" />, protocol: "PWM / Serial" },
  { id: "temp-sensor-1", label: "Sensor Module", icon: <Thermometer className="h-4 w-4" />, protocol: "I²C / SPI" },
  { id: "cam-pantilt-1", label: "Security Camera", icon: <Camera className="h-4 w-4" />, protocol: "RTSP / HTTP" },
];

const GOVERNANCE_CHECKS = [
  { id: "identity", label: "Identity", desc: "Operator session validated" },
  { id: "authority", label: "Authority", desc: "Device class in operator scope" },
  { id: "boundary", label: "Hardware Boundary", desc: "Adapter gate enforced" },
  { id: "simulation", label: "Simulation Required", desc: "Twin-first execution confirmed" },
  { id: "audit", label: "Audit Trail", desc: "Connection event logged" },
];

function genSessionId() {
  return "SXS-" + Math.random().toString(36).slice(2, 8).toUpperCase();
}

export function HardwareConnectionPanel({ simState, onAuditEvent }: Props) {
  const [step, setStep] = useState<"select-device" | "select-mode" | "handshake" | "connected">("select-device");
  const [selectedDevice, setSelectedDevice] = useState<DeviceClass | null>(null);
  const [conn, setConn] = useState<ConnectionState>({
    connected: false,
    mode: "virtual",
    deviceClass: null,
    sessionId: "",
    heartbeat: 0,
    latencyMs: 0,
    packetCount: 0,
    adapterLocked: true,
  });
  const [handshakeProgress, setHandshakeProgress] = useState(0);

  useEffect(() => {
    if (!conn.connected) return;
    const interval = setInterval(() => {
      setConn((c) => ({
        ...c,
        heartbeat: c.heartbeat + 1,
        latencyMs: 8 + Math.floor(Math.random() * 28),
        packetCount: c.packetCount + 1,
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, [conn.connected]);

  const runHandshake = useCallback((device: DeviceClass, mode: ConnectionMode) => {
    setStep("handshake");
    setHandshakeProgress(0);
    let progress = 0;
    const interval = setInterval(() => {
      progress += 1;
      setHandshakeProgress(progress);
      if (progress >= GOVERNANCE_CHECKS.length) {
        clearInterval(interval);
        const sessionId = genSessionId();
        setConn({
          connected: true,
          mode,
          deviceClass: device,
          sessionId,
          heartbeat: 1,
          latencyMs: 12 + Math.floor(Math.random() * 20),
          packetCount: 0,
          adapterLocked: true,
        });
        setStep("connected");
        onAuditEvent?.("HARDWARE_CONNECTED_VIRTUAL", `Virtual adapter active · Device class: ${device.label} · Session: ${sessionId}`);
      }
    }, 400);
  }, [onAuditEvent]);

  const handleDisconnect = useCallback(() => {
    onAuditEvent?.("HARDWARE_DISCONNECTED", `Operator disconnected from ${conn.deviceClass?.label ?? "device"} · Session: ${conn.sessionId}`);
    setConn((c) => ({ ...c, connected: false, deviceClass: null }));
    setStep("select-device");
    setSelectedDevice(null);
    setHandshakeProgress(0);
  }, [conn.deviceClass, conn.sessionId, onAuditEvent]);

  const handleLockAdapter = useCallback(() => {
    onAuditEvent?.("HARDWARE_ADAPTER_LOCKED", `Adapter locked by operator · Session: ${conn.sessionId}`);
    setConn((c) => ({ ...c, adapterLocked: true }));
  }, [conn.sessionId, onAuditEvent]);

  return (
    <div className="rounded-xl border border-border/40 bg-card/50 px-5 py-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-display font-medium uppercase tracking-widest text-muted-foreground">
            Hardware Connection
          </p>
          <p className="text-[10px] font-mono text-muted-foreground/40 mt-0.5">
            Connect, inspect, simulate, and govern edge-device command pathways
          </p>
        </div>
        <Badge variant="outline" className={`font-mono text-[9px] gap-1 ${
          conn.connected
            ? "border-emerald-700/30 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-400"
            : "border-muted-foreground/20 text-muted-foreground/50"
        }`}>
          <span className={`h-1.5 w-1.5 rounded-full ${conn.connected ? "bg-emerald-700 dark:bg-emerald-400 animate-pulse" : "bg-muted-foreground/30"}`} />
          {conn.connected ? "Virtual Adapter Active" : "Adapter Standby"}
        </Badge>
      </div>

      <AnimatePresence mode="wait">

        {/* Step 1: Select device */}
        {step === "select-device" && (
          <motion.div key="step1" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-3">
            <p className="text-[10px] font-mono text-muted-foreground/50 uppercase tracking-widest">Step 1 — Select device class</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {DEVICE_CLASSES.map((dev) => (
                <button
                  key={dev.id}
                  onClick={() => {
                    setSelectedDevice(dev);
                    onAuditEvent?.("DEVICE_SELECTED", `Device class selected: ${dev.label}`);
                  }}
                  className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-left transition-all ${
                    selectedDevice?.id === dev.id
                      ? "border-primary/40 bg-primary/8 text-primary"
                      : "border-border/40 bg-background/40 text-muted-foreground hover:border-border hover:text-foreground"
                  }`}
                >
                  <span className="shrink-0">{dev.icon}</span>
                  <div>
                    <div className="text-[10px] font-display font-medium leading-tight">{dev.label}</div>
                    <div className="text-[9px] font-mono opacity-50">{dev.protocol}</div>
                  </div>
                </button>
              ))}
            </div>
            {selectedDevice && (
              <Button
                size="sm"
                onClick={() => {
                  onAuditEvent?.("CONNECTION_MODE_SELECTED", `Connection mode: Virtual Hardware · Device: ${selectedDevice.label}`);
                  runHandshake(selectedDevice, "virtual");
                }}
                className="bg-emerald-700 dark:bg-emerald-600 hover:bg-emerald-800 dark:hover:bg-emerald-500 text-white text-xs font-mono gap-1.5"
              >
                <Wifi className="h-3 w-3" />
                Connect Virtual Adapter
              </Button>
            )}
            <p className="text-[10px] font-mono text-muted-foreground/35">
              Virtual hardware mode is always available. Local serial adapters are not yet available in this browser environment.
            </p>
          </motion.div>
        )}

        {/* Step 2: Handshake */}
        {step === "handshake" && (
          <motion.div key="step2" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-3">
            <p className="text-[10px] font-mono text-muted-foreground/50 uppercase tracking-widest">Governance Handshake</p>
            <div className="space-y-2">
              {GOVERNANCE_CHECKS.map((check, i) => {
                const done = i < handshakeProgress;
                const active = i === handshakeProgress;
                return (
                  <div key={check.id} className={`flex items-center gap-2.5 rounded-lg border px-3 py-2 transition-all ${
                    done ? "border-emerald-700/25 dark:border-emerald-500/25 bg-emerald-700/4 dark:bg-emerald-500/4" :
                    active ? "border-primary/30 bg-primary/6 animate-pulse" :
                    "border-border/20 opacity-40"
                  }`}>
                    {done
                      ? <CheckCircle className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" />
                      : active
                        ? <RefreshCw className="h-3.5 w-3.5 text-primary shrink-0 animate-spin" />
                        : <Shield className="h-3.5 w-3.5 text-muted-foreground/30 shrink-0" />
                    }
                    <div>
                      <div className={`text-[10px] font-display font-medium ${done ? "text-emerald-700 dark:text-emerald-400" : active ? "text-primary" : "text-muted-foreground/40"}`}>
                        {check.label}
                      </div>
                      <div className="text-[9px] font-mono text-muted-foreground/40">{check.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Step 3: Connected */}
        {step === "connected" && conn.connected && (
          <motion.div key="step3" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { label: "Device", value: conn.deviceClass?.label ?? "—" },
                { label: "Session", value: conn.sessionId },
                { label: "Protocol", value: conn.deviceClass?.protocol ?? "—" },
                { label: "Mode", value: "Virtual Adapter" },
                { label: "Heartbeat", value: `${conn.heartbeat} pulses`, icon: <Activity className="h-3 w-3" /> },
                { label: "Latency", value: `${conn.latencyMs} ms`, icon: <Signal className="h-3 w-3" /> },
                { label: "Packets", value: String(conn.packetCount) },
                { label: "Safety State", value: conn.adapterLocked ? "Adapter Locked" : "Adapter Ready", warn: !conn.adapterLocked },
              ].map((item) => (
                <div key={item.label} className="rounded-lg border border-border/30 bg-background/40 px-3 py-2">
                  <div className="text-[9px] font-mono text-muted-foreground/40 uppercase tracking-wider mb-0.5">{item.label}</div>
                  <div className={`text-[11px] font-mono font-semibold truncate ${item.warn ? "text-amber-700 dark:text-amber-400" : "text-foreground/80"}`}>
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Live device state */}
            <div className="rounded-lg border border-border/30 bg-background/30 px-3 py-2 space-y-1">
              <p className="text-[9px] font-mono text-muted-foreground/40 uppercase tracking-widest">Live Simulator State</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1 text-[10px] font-mono">
                <div><span className="text-muted-foreground/40">LED:</span> <span className={simState.ledOn ? "text-amber-700 dark:text-amber-400" : "text-muted-foreground/60"}>{simState.ledOn ? "ON" : "OFF"}</span></div>
                <div><span className="text-muted-foreground/40">Servo:</span> <span className="text-sky-700 dark:text-sky-400">{simState.servoAngle}°</span></div>
                <div><span className="text-muted-foreground/40">ESP32:</span> <span className={simState.esp32Connected ? "text-emerald-700 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}>{simState.esp32Connected ? "CONN" : "OFF"}</span></div>
                <div><span className="text-muted-foreground/40">GPIO4:</span> <span className={simState.gpio4High ? "text-emerald-700 dark:text-emerald-400" : "text-muted-foreground/60"}>{simState.gpio4High ? "HIGH" : "LOW"}</span></div>
                <div><span className="text-muted-foreground/40">Temp:</span> <span className="text-orange-700 dark:text-orange-400">{simState.temperatureC.toFixed(1)}°C</span></div>
                <div><span className="text-muted-foreground/40">Cam:</span> <span className="text-primary/80">{simState.cameraMode.toUpperCase()}</span></div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {!conn.adapterLocked && (
                <Button size="sm" variant="outline" onClick={handleLockAdapter}
                  className="text-xs font-mono border-amber-500/30 text-amber-700 dark:text-amber-400 hover:bg-amber-500/10 gap-1.5">
                  <Lock className="h-3 w-3" /> Lock Adapter
                </Button>
              )}
              <Button size="sm" variant="outline" onClick={handleDisconnect}
                className="text-xs font-mono border-red-500/20 text-red-600 dark:text-red-400 hover:bg-red-500/10 gap-1.5">
                <Unplug className="h-3 w-3" /> Disconnect
              </Button>
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-muted-foreground/40 ml-auto">
                <AlertTriangle className="h-3 w-3" />
                Hardware execution gated by governance
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
