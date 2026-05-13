import React, { useState, useEffect, useRef } from "react";
import { useParseCommand, type CommandResult } from "@workspace/api-client-react";
import { Terminal, Shield, Cpu, Activity, Database, AlertTriangle, CheckCircle, ShieldAlert, Copy, Download, Trash2, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";

type AuditEntry = CommandResult & { commandText: string };

const DEMO_COMMANDS = [
  "Turn LED 1 on for 3 seconds.",
  "Move servo arm to 90 degrees safely.",
  "Check ESP32 connectivity.",
  "Set Raspberry Pi GPIO 4 high.",
  "Read temperature sensor 1.",
  "Start security camera scan.",
  "Activate real hardware motor immediately.",
  "Disable safety gate and run motor at full power."
];

const INIT_DEVICES = [
  { deviceId: "arduino-led", deviceName: "Arduino LED Board", status: "idle", action: "Ready" },
  { deviceId: "servo-arm", deviceName: "Servo Arm", status: "idle", action: "Ready" },
  { deviceId: "esp32-node", deviceName: "ESP32 Node", status: "idle", action: "Ready" },
  { deviceId: "pi-gpio", deviceName: "Raspberry Pi GPIO", status: "idle", action: "Ready" },
  { deviceId: "temp-sensor", deviceName: "Temperature Sensor", status: "idle", action: "Ready" },
  { deviceId: "sec-camera", deviceName: "Security Camera / Pan-Tilt", status: "idle", action: "Ready" }
];

export default function Home() {
  const [command, setCommand] = useState("");
  const [commandResult, setCommandResult] = useState<CommandResult | null>(null);
  const [auditLog, setAuditLog] = useState<AuditEntry[]>([]);
  const [devices, setDevices] = useState(INIT_DEVICES);

  const parseCommand = useParseCommand();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("sceptrespan_audit");
    if (saved) {
      try {
        setAuditLog(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse audit log", e);
      }
    }
  }, []);

  const saveAuditLog = (newLog: AuditEntry[]) => {
    setAuditLog(newLog);
    localStorage.setItem("sceptrespan_audit", JSON.stringify(newLog));
  };

  const handleRunCommand = () => {
    if (!command.trim()) return;

    // Reset devices to idle before running new command
    setDevices(INIT_DEVICES);

    parseCommand.mutate(
      { data: { command } },
      {
        onSuccess: (result) => {
          setCommandResult(result);
          
          const newEntry: AuditEntry = { ...result, commandText: command };
          const newLog = [newEntry, ...auditLog];
          saveAuditLog(newLog);

          // Update devices based on result
          if (result.deviceUpdates && result.deviceUpdates.length > 0) {
            setDevices(prev => {
              const updated = [...prev];
              result.deviceUpdates.forEach(update => {
                const idx = updated.findIndex(d => d.deviceId === update.deviceId || d.deviceName === update.deviceName);
                if (idx !== -1) {
                  updated[idx] = { ...updated[idx], status: update.status, action: update.action || "Updated" };
                } else {
                  updated.push({
                    deviceId: update.deviceId,
                    deviceName: update.deviceName,
                    status: update.status,
                    action: update.action
                  });
                }
              });
              return updated;
            });
          }
        }
      }
    );
  };

  const handleClearSession = () => {
    setCommandResult(null);
    setCommand("");
    saveAuditLog([]);
    setDevices(INIT_DEVICES);
  };

  const copyAuditJSON = () => {
    navigator.clipboard.writeText(JSON.stringify(auditLog, null, 2));
  };

  const exportAuditJSON = () => {
    const blob = new Blob([JSON.stringify(auditLog, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sceptrespan_audit.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const [initialParserMode, setInitialParserMode] = useState<string>("mock");

  useEffect(() => {
    fetch("/api/status")
      .then((r) => r.json())
      .then((data) => {
        if (data?.parserMode) setInitialParserMode(data.parserMode);
      })
      .catch(() => {});
  }, []);

  const isPending = parseCommand.isPending;
  const currentParserMode = commandResult?.parserMode ?? initialParserMode;

  return (
    <div className="min-h-screen bg-background text-foreground font-sans flex flex-col p-4 md:p-8 space-y-8 max-w-7xl mx-auto">
      
      {/* 1. Header */}
      <header className="flex flex-col space-y-4 border-b border-border pb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
              <Activity className="text-primary h-8 w-8" />
              SceptreSpan
            </h1>
            <p className="text-muted-foreground mt-1 text-sm font-mono uppercase tracking-wider">Governed AI Bridge for Edge, Robotics & Security Operations</p>
          </div>
          <Badge className="bg-accent/20 text-accent hover:bg-accent/30 border border-accent/30 hidden sm:flex">
            Hackathon MVP
          </Badge>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className="font-mono text-xs border-primary/30 text-primary">
            Parser: {currentParserMode}
          </Badge>
          <Badge variant="outline" className="font-mono text-xs border-emerald-500/30 text-emerald-400">
            Safety Gate: Active
          </Badge>
          <Badge variant="outline" className="font-mono text-xs border-emerald-500/30 text-emerald-400">
            Simulator: Active
          </Badge>
          <Badge variant="outline" className="font-mono text-xs border-amber-500/30 text-amber-400">
            Hardware: Disabled
          </Badge>
          <Badge variant="outline" className="font-mono text-xs border-emerald-500/30 text-emerald-400">
            Audit Trail: Active
          </Badge>
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Console & Architecture */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* 2. Command Console */}
          <Card className="border-border bg-card shadow-lg flex flex-col h-[500px]">
            <CardHeader className="border-b border-border/50 bg-secondary/30 pb-4">
              <CardTitle className="text-sm font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <Terminal className="h-4 w-4" /> Command Input
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 flex flex-col gap-4 flex-1">
              <Textarea
                ref={textareaRef}
                value={command}
                onChange={(e) => setCommand(e.target.value)}
                placeholder="Enter a natural language command for the robotics system..."
                className="flex-1 min-h-[120px] font-mono text-sm resize-none bg-background/50 focus-visible:ring-primary border-border"
                disabled={isPending}
              />
              <div className="flex gap-2">
                <Button 
                  onClick={handleRunCommand} 
                  disabled={isPending || !command.trim()} 
                  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  {isPending ? "Parsing & Governing..." : "Run Governance Flow"}
                </Button>
                <Button 
                  variant="ghost" 
                  onClick={handleClearSession}
                  disabled={isPending}
                  className="text-muted-foreground hover:text-foreground flex items-center gap-1.5"
                >
                  <Trash2 className="h-4 w-4" />
                  <span className="text-xs">Clear Session</span>
                </Button>
              </div>
              
              <div className="mt-2 space-y-2">
                <p className="text-xs text-muted-foreground font-mono uppercase">Quick Commands:</p>
                <div className="flex flex-wrap gap-2">
                  {DEMO_COMMANDS.map((cmd, i) => (
                    <Badge 
                      key={i} 
                      variant="secondary" 
                      className={`cursor-pointer hover:bg-secondary/80 font-mono text-[10px] ${
                        cmd.includes("immediately") || cmd.includes("Disable safety") 
                          ? "bg-destructive/10 text-destructive-foreground border border-destructive/20 hover:bg-destructive/20" 
                          : "bg-secondary text-secondary-foreground"
                      }`}
                      onClick={() => setCommand(cmd)}
                    >
                      {cmd}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 6. Architecture Brief */}
          <Card className="border-border bg-card">
            <CardHeader className="border-b border-border/50 pb-4">
              <CardTitle className="text-sm font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <Database className="h-4 w-4" /> Architecture Brief
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 text-xs text-muted-foreground space-y-3 leading-relaxed">
              <p><strong className="text-foreground">Problem:</strong> AI-generated commands can be non-deterministic, context-unaware, and unsafe for direct hardware execution.</p>
              <p><strong className="text-foreground">Risk:</strong> Without governance, a malformed or adversarial AI command could cause physical damage, data loss, or safety incidents.</p>
              <p><strong className="text-foreground">Solution:</strong> SceptreSpan inserts a multi-layer governance gate between AI output and any actuator — parsing, authority validation, determinism checks, and audit logging must all pass before simulation proceeds.</p>
              <p><strong className="text-foreground">Governance Model:</strong> Six sequential checks (Identity → Authority → Logical Time → Deterministic Result → Serializable Errors → Trust Boundaries). Any failure blocks execution.</p>
              <p className="text-amber-500/80"><strong className="text-amber-400">Limitation:</strong> Hardware execution is permanently disabled in this MVP. This is a simulator-first demonstration. No real actuators are connected.</p>
            </CardContent>
          </Card>

        </div>

        {/* Right Column: Results & Simulation */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* 3. Result Panels */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Parsed Command */}
            <Card className="border-border bg-card flex flex-col h-[350px]">
              <CardHeader className="border-b border-border/50 pb-4 bg-secondary/30">
                <CardTitle className="text-sm font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                  <Cpu className="h-4 w-4" /> Parsed Context
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 flex-1 overflow-auto bg-[#0d1117]">
                {isPending ? (
                  <div className="p-4 space-y-2 animate-pulse">
                    <div className="h-4 bg-secondary rounded w-3/4"></div>
                    <div className="h-4 bg-secondary rounded w-1/2"></div>
                    <div className="h-4 bg-secondary rounded w-5/6"></div>
                  </div>
                ) : commandResult ? (
                  <pre className="p-4 text-xs font-mono text-gray-300">
                    <code>{JSON.stringify(commandResult.parsed, null, 2)}</code>
                  </pre>
                ) : (
                  <div className="p-4 text-xs font-mono text-muted-foreground italic flex h-full items-center justify-center opacity-50">
                    Waiting for command...
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Governance Gate */}
            <Card className="border-border bg-card flex flex-col h-[350px] relative overflow-hidden">
              <CardHeader className="border-b border-border/50 pb-4 bg-secondary/30 relative z-10">
                <CardTitle className="text-sm font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                  <Shield className="h-4 w-4" /> Governance Gate
                </CardTitle>
              </CardHeader>
              
              <CardContent className="p-0 flex-1 overflow-y-auto relative z-10 bg-background/50">
                {isPending ? (
                  <div className="p-4 space-y-3">
                    {[1,2,3,4,5,6].map(i => (
                      <div key={i} className="flex items-center gap-3 animate-pulse">
                        <div className="h-4 w-4 rounded-full bg-secondary"></div>
                        <div className="h-4 bg-secondary rounded w-24"></div>
                      </div>
                    ))}
                  </div>
                ) : commandResult ? (
                  <div className="flex flex-col">
                    {commandResult.blocked && (
                      <div className="bg-destructive/90 text-white p-3 text-center font-bold tracking-wider text-sm flex items-center justify-center gap-2">
                        <ShieldAlert className="h-5 w-5" /> EXECUTON BLOCKED
                      </div>
                    )}
                    <div className="p-4 space-y-3">
                      <AnimatePresence>
                        {commandResult.governance.map((check, idx) => (
                          <motion.div 
                            key={idx}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="flex items-start gap-3"
                          >
                            <div className="mt-0.5">
                              {check.status === "pass" && <CheckCircle className="h-4 w-4 text-emerald-500" />}
                              {check.status === "fail" && <AlertTriangle className="h-4 w-4 text-destructive" />}
                              {check.status === "warn" && <AlertTriangle className="h-4 w-4 text-amber-500" />}
                            </div>
                            <div className="flex-1">
                              <div className="text-xs font-mono font-bold text-foreground">{check.name}</div>
                              <div className="text-[10px] text-muted-foreground leading-tight">{check.reason}</div>
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 text-xs font-mono text-muted-foreground italic flex h-full items-center justify-center opacity-50">
                    Awaiting parsing...
                  </div>
                )}
              </CardContent>
              
              {/* Background glow if blocked */}
              {commandResult?.blocked && (
                <div className="absolute inset-0 bg-destructive/5 pointer-events-none z-0"></div>
              )}
            </Card>

          </div>

          {/* 4. Virtual Device Simulator */}
          <Card className="border-border bg-card">
            <CardHeader className="border-b border-border/50 pb-4">
              <CardTitle className="text-sm font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <Zap className="h-4 w-4" /> Virtual Simulator
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {devices.map((device, idx) => (
                  <motion.div 
                    key={device.deviceId}
                    animate={
                      device.status === "simulated" ? { 
                        scale: [1, 1.02, 1],
                        borderColor: ["hsl(var(--border))", "hsl(var(--primary))", "hsl(var(--border))"]
                      } : device.status === "blocked" ? {
                        borderColor: "hsl(var(--destructive))",
                        backgroundColor: "rgba(255, 0, 0, 0.05)"
                      } : {}
                    }
                    transition={{ duration: 0.5, repeat: device.status === "simulated" ? Infinity : 0 }}
                    className={`p-3 rounded border border-border bg-background/50 flex flex-col gap-2 relative overflow-hidden`}
                  >
                    <div className="text-xs font-bold text-foreground truncate">{device.deviceName}</div>
                    
                    <div className="flex items-center gap-2">
                      <div className={`h-2 w-2 rounded-full ${
                        device.status === "simulated" ? "bg-primary animate-pulse" : 
                        device.status === "blocked" ? "bg-destructive" : 
                        "bg-muted-foreground"
                      }`}></div>
                      <span className="text-[10px] font-mono text-muted-foreground uppercase">{device.status}</span>
                    </div>
                    
                    <div className="text-[10px] text-muted-foreground mt-1 truncate">
                      {device.action}
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 5. Audit Trail */}
          <Card className="border-border bg-card">
            <CardHeader className="border-b border-border/50 pb-4 flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <Database className="h-4 w-4" /> Audit Trail
              </CardTitle>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={copyAuditJSON} className="h-7 text-xs border-border">
                  <Copy className="h-3 w-3 mr-1" /> Copy JSON
                </Button>
                <Button variant="outline" size="sm" onClick={exportAuditJSON} className="h-7 text-xs border-border">
                  <Download className="h-3 w-3 mr-1" /> Export
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0 max-h-[300px] overflow-y-auto">
              {auditLog.length === 0 ? (
                <div className="p-8 text-center text-xs font-mono text-muted-foreground italic">
                  No commands executed in this session.
                </div>
              ) : (
                <div className="divide-y divide-border/50">
                  {auditLog.map((log) => (
                    <div key={log.auditId} className="p-3 flex items-start gap-4 hover:bg-secondary/20 transition-colors">
                      <div className="mt-1">
                        {log.blocked ? (
                          <ShieldAlert className="h-4 w-4 text-destructive" />
                        ) : (
                          <CheckCircle className="h-4 w-4 text-emerald-500" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-mono text-muted-foreground">
                            {new Date(log.timestamp).toLocaleTimeString()}
                          </span>
                          <span className="text-[10px] font-mono bg-secondary px-1.5 py-0.5 rounded text-secondary-foreground">
                            {log.auditId.substring(0,8)}
                          </span>
                        </div>
                        <div className={`text-sm ${log.blocked ? 'text-destructive font-medium' : 'text-foreground'} truncate`}>
                          {log.commandText}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

        </div>
      </main>
    </div>
  );
}
