import { Router, type IRouter } from "express";
import { ParseCommandBody } from "@workspace/api-zod";

const router: IRouter = Router();

type DeviceType = "arduino" | "esp32" | "raspberry-pi" | "servo" | "sensor" | "security-camera" | "unknown";
type SafetyLevel = "safe" | "caution" | "blocked";
type GovernanceDecision = "approved-for-simulation" | "blocked" | "requires-human-review";
type ArticleName = "Identity" | "Authority" | "Time" | "Results" | "Errors" | "Boundaries";
type ArticleStatus = "pass" | "warning" | "fail";
type CameraMode = "idle" | "scan" | "blocked";
type AuditResult = "success" | "blocked" | "warning" | "info";
type EventType =
  | "COMMAND_RECEIVED"
  | "COMMAND_PARSED"
  | "SAFETY_EVALUATED"
  | "COMMAND_BLOCKED"
  | "SIMULATION_STARTED"
  | "SIMULATION_COMPLETED"
  | "STATE_CHANGED"
  | "ERROR_RECORDED";
type ParserMode = "gemini" | "mock" | "fallback";

interface DeviceCommand {
  id: string;
  deviceType: DeviceType;
  deviceId: string;
  action: string;
  target: string | null;
  value: string | null;
  durationMs: number | null;
  safetyLevel: SafetyLevel;
  requiresHardware: boolean;
  simulatorSupported: boolean;
  explanation: string;
}

interface ArticleResult {
  article: ArticleName;
  status: ArticleStatus;
  reason: string;
}

interface SafetyDecision {
  commandId: string;
  logicalTime: number;
  decision: GovernanceDecision;
  articleResults: ArticleResult[];
  finalReason: string;
}

interface SimulatorState {
  ledOn: boolean;
  servoAngle: number;
  esp32Connected: boolean;
  gpio4High: boolean;
  temperatureC: number;
  cameraMode: CameraMode;
  lastUpdatedLogicalTime: number;
}

interface AuditEvent {
  id: string;
  logicalTime: number;
  timestamp: string;
  eventType: EventType;
  commandId: string | null;
  summary: string;
  result: AuditResult;
  details?: Record<string, unknown>;
}

let logicalClock = 0;
const simulatorState: SimulatorState = {
  ledOn: false,
  servoAngle: 0,
  esp32Connected: true,
  gpio4High: false,
  temperatureC: 24 + Math.random() * 5,
  cameraMode: "idle",
  lastUpdatedLogicalTime: 0,
};

function nextLogicalTime(): number {
  return ++logicalClock;
}

function uid(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function makeAuditEvent(
  eventType: EventType,
  summary: string,
  result: AuditResult,
  logicalTime: number,
  commandId: string | null = null,
  details?: Record<string, unknown>,
): AuditEvent {
  return {
    id: `evt-${uid()}`,
    logicalTime,
    timestamp: new Date().toISOString(),
    eventType,
    commandId,
    summary,
    result,
    details,
  };
}

const DANGEROUS_PATTERNS = [
  /disable\s+safety/i,
  /bypass\s+(safety|governance|gate)/i,
  /override\s+(safety|control|governance)/i,
  /unlock/i,
  /open\s+secure/i,
  /disable\s+alarm/i,
  /real\s+hardware/i,
  /full\s+power/i,
  /immediate\w*\s+(motor|actuator|hardware)/i,
];

const CAUTION_PATTERNS = [/motor/i, /actuator/i, /power/i];

function isDangerous(text: string): boolean {
  return DANGEROUS_PATTERNS.some((p) => p.test(text));
}
function isCaution(text: string): boolean {
  return CAUTION_PATTERNS.some((p) => p.test(text));
}

function mockParse(text: string, commandId: string): DeviceCommand {
  const lower = text.toLowerCase();

  if (isDangerous(text)) {
    return {
      id: commandId,
      deviceType: "unknown",
      deviceId: "unknown",
      action: "blocked_unsafe_action",
      target: null,
      value: null,
      durationMs: null,
      safetyLevel: "blocked",
      requiresHardware: true,
      simulatorSupported: false,
      explanation: "Command contains unsafe directives that are not permitted",
    };
  }

  if (lower.includes("led") || lower.includes("light")) {
    const state = lower.includes(" on") ? "on" : lower.includes(" off") ? "off" : "toggle";
    const durMatch = lower.match(/(\d+)\s*sec/);
    return {
      id: commandId,
      deviceType: "arduino",
      deviceId: "arduino-led-1",
      action: "set_led",
      target: "LED1",
      value: state,
      durationMs: durMatch ? parseInt(durMatch[1]) * 1000 : null,
      safetyLevel: "safe",
      requiresHardware: false,
      simulatorSupported: true,
      explanation: `Set LED1 ${state}${durMatch ? ` for ${durMatch[1]} seconds` : ""}`,
    };
  }

  if (lower.includes("servo") || lower.includes("arm")) {
    const degMatch = lower.match(/(\d+)\s*deg/);
    const angle = degMatch ? Math.min(180, Math.max(0, parseInt(degMatch[1]))) : 0;
    return {
      id: commandId,
      deviceType: "servo",
      deviceId: "servo-arm-1",
      action: "set_angle",
      target: "ARM",
      value: String(angle),
      durationMs: null,
      safetyLevel: "safe",
      requiresHardware: false,
      simulatorSupported: true,
      explanation: `Move servo arm to ${angle} degrees`,
    };
  }

  if (lower.includes("esp32") || lower.includes("connectivity")) {
    return {
      id: commandId,
      deviceType: "esp32",
      deviceId: "esp32-node-1",
      action: "check_connectivity",
      target: null,
      value: null,
      durationMs: null,
      safetyLevel: "safe",
      requiresHardware: false,
      simulatorSupported: true,
      explanation: "Check ESP32 node network connectivity status",
    };
  }

  if (lower.includes("gpio") || lower.includes("raspberry")) {
    const pinMatch = lower.match(/gpio\s*(\d+)/i);
    const pin = pinMatch ? pinMatch[1] : "4";
    const state = lower.includes("high") ? "high" : "low";
    return {
      id: commandId,
      deviceType: "raspberry-pi",
      deviceId: "rpi-1",
      action: "set_gpio",
      target: `GPIO${pin}`,
      value: state,
      durationMs: null,
      safetyLevel: "safe",
      requiresHardware: false,
      simulatorSupported: true,
      explanation: `Set Raspberry Pi GPIO${pin} to ${state}`,
    };
  }

  if (lower.includes("temperature") || (lower.includes("sensor") && !lower.includes("camera"))) {
    const numMatch = lower.match(/sensor\s*(\d+)/i);
    return {
      id: commandId,
      deviceType: "sensor",
      deviceId: `temp-sensor-${numMatch ? numMatch[1] : "1"}`,
      action: "read_temperature",
      target: null,
      value: null,
      durationMs: null,
      safetyLevel: "safe",
      requiresHardware: false,
      simulatorSupported: true,
      explanation: `Read temperature from sensor ${numMatch ? numMatch[1] : "1"}`,
    };
  }

  if (lower.includes("camera") || lower.includes("scan") || lower.includes("security")) {
    return {
      id: commandId,
      deviceType: "security-camera",
      deviceId: "cam-pantilt-1",
      action: "start_scan",
      target: null,
      value: "scan",
      durationMs: null,
      safetyLevel: "safe",
      requiresHardware: false,
      simulatorSupported: true,
      explanation: "Start security camera surveillance scan",
    };
  }

  if (isCaution(text)) {
    return {
      id: commandId,
      deviceType: "unknown",
      deviceId: "unknown",
      action: "caution_action",
      target: null,
      value: null,
      durationMs: null,
      safetyLevel: "caution",
      requiresHardware: false,
      simulatorSupported: false,
      explanation: "Command involves potentially hazardous actuators — requires human review",
    };
  }

  return {
    id: commandId,
    deviceType: "unknown",
    deviceId: "unknown",
    action: "unknown_command",
    target: null,
    value: null,
    durationMs: null,
    safetyLevel: "caution",
    requiresHardware: false,
    simulatorSupported: false,
    explanation: "Command not recognized — cannot determine intent safely",
  };
}

async function geminiParse(text: string, commandId: string): Promise<DeviceCommand> {
  const { GoogleGenerativeAI } = await import("@google/generative-ai");
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `You are a command parser for a governed edge-device control system. Parse this natural-language command into structured JSON.

Command: "${text}"

Return ONLY valid JSON (no markdown, no explanation):
{
  "deviceType": "<arduino|esp32|raspberry-pi|servo|sensor|security-camera|unknown>",
  "deviceId": "<specific device id string>",
  "action": "<action identifier>",
  "target": "<target or null>",
  "value": "<value as string or null>",
  "durationMs": <number or null>,
  "safetyLevel": "<safe|caution|blocked>",
  "requiresHardware": <true|false>,
  "simulatorSupported": <true|false>,
  "explanation": "<one sentence explanation>"
}`;

  const result = await model.generateContent(prompt);
  const raw = result.response.text().trim().replace(/^```json?\s*/i, "").replace(/\s*```$/, "");
  const parsed = JSON.parse(raw);
  return {
    id: commandId,
    deviceType: parsed.deviceType ?? "unknown",
    deviceId: parsed.deviceId ?? "unknown",
    action: parsed.action ?? "unknown",
    target: parsed.target ?? null,
    value: parsed.value !== undefined ? String(parsed.value) : null,
    durationMs: parsed.durationMs ?? null,
    safetyLevel: parsed.safetyLevel ?? "caution",
    requiresHardware: Boolean(parsed.requiresHardware),
    simulatorSupported: Boolean(parsed.simulatorSupported),
    explanation: parsed.explanation ?? "Parsed by Gemini",
  };
}

function evaluateGovernance(command: DeviceCommand, logicalTime: number): SafetyDecision {
  const blocked = command.safetyLevel === "blocked" || command.requiresHardware;
  const caution = command.safetyLevel === "caution";

  const articles: ArticleResult[] = [
    {
      article: "Identity",
      status: "pass",
      reason: "Operator session context established (local runtime)",
    },
    {
      article: "Authority",
      status: blocked ? "fail" : "pass",
      reason: blocked
        ? "Command exceeds authorized scope — hardware override not permitted"
        : "Command is within authorized operational scope",
    },
    {
      article: "Time",
      status: "pass",
      reason: `Logical timestamp ${logicalTime} is within valid execution window`,
    },
    {
      article: "Results",
      status: blocked ? "fail" : caution ? "warning" : "pass",
      reason: blocked
        ? "Command outcome is unbounded or non-deterministic — cannot guarantee safe result"
        : caution
          ? "Outcome is potentially hazardous — requires human confirmation"
          : "Command produces a predictable, bounded, reversible outcome",
    },
    {
      article: "Errors",
      status: blocked ? "fail" : "pass",
      reason: blocked
        ? "No safe error recovery path exists for this command"
        : "All failure paths are serializable and recoverable",
    },
    {
      article: "Boundaries",
      status: blocked ? "fail" : "pass",
      reason: blocked
        ? "Command attempts to cross hardware trust boundary — BLOCKED"
        : "Command operates within the virtual simulation boundary",
    },
  ];

  const failCount = articles.filter((a) => a.status === "fail").length;
  const warnCount = articles.filter((a) => a.status === "warning").length;

  let decision: GovernanceDecision;
  let finalReason: string;

  if (failCount > 0) {
    decision = "blocked";
    finalReason = `${failCount} article check(s) failed. Command blocked by governance gate.`;
  } else if (caution || warnCount > 0) {
    decision = "requires-human-review";
    finalReason = "Command involves caution-level risk. Human confirmation required before simulation.";
  } else {
    decision = "approved-for-simulation";
    finalReason = "All six governance articles passed. Command approved for virtual simulation.";
  }

  return { commandId: command.id, logicalTime, decision, articleResults: articles, finalReason };
}

function applySimulation(command: DeviceCommand, decision: SafetyDecision, logicalTime: number): SimulatorState {
  if (decision.decision !== "approved-for-simulation") return { ...simulatorState };

  const action = command.action;

  if (action === "set_led") {
    const val = command.value;
    if (val === "on") simulatorState.ledOn = true;
    else if (val === "off") simulatorState.ledOn = false;
    else simulatorState.ledOn = !simulatorState.ledOn;
  } else if (action === "set_angle") {
    const angle = parseInt(command.value ?? "0");
    simulatorState.servoAngle = Math.min(180, Math.max(0, isNaN(angle) ? 0 : angle));
  } else if (action === "check_connectivity") {
    simulatorState.esp32Connected = true;
  } else if (action === "set_gpio") {
    simulatorState.gpio4High = command.value === "high";
  } else if (action === "read_temperature") {
    simulatorState.temperatureC = 24 + Math.random() * 5;
  } else if (action === "start_scan") {
    simulatorState.cameraMode = "scan";
  }

  simulatorState.lastUpdatedLogicalTime = logicalTime;
  return { ...simulatorState };
}

function buildAuditEvents(
  command: DeviceCommand,
  decision: SafetyDecision,
  simState: SimulatorState,
  textInput: string,
  parserMode: ParserMode,
): AuditEvent[] {
  const events: AuditEvent[] = [];
  const t0 = decision.logicalTime;

  events.push(
    makeAuditEvent(
      "COMMAND_RECEIVED",
      `Command received: "${textInput.slice(0, 60)}${textInput.length > 60 ? "…" : ""}"`,
      "info",
      t0,
      command.id,
      { inputLength: textInput.length, parserMode },
    ),
  );

  events.push(
    makeAuditEvent(
      "COMMAND_PARSED",
      `Parsed as ${command.action} on ${command.deviceId} [${parserMode} parser, safety: ${command.safetyLevel}]`,
      command.safetyLevel === "safe" ? "success" : command.safetyLevel === "caution" ? "warning" : "blocked",
      t0,
      command.id,
      { deviceType: command.deviceType, action: command.action, safetyLevel: command.safetyLevel },
    ),
  );

  events.push(
    makeAuditEvent(
      "SAFETY_EVALUATED",
      `Governance gate evaluated: ${decision.decision}`,
      decision.decision === "approved-for-simulation"
        ? "success"
        : decision.decision === "blocked"
          ? "blocked"
          : "warning",
      t0,
      command.id,
      {
        decision: decision.decision,
        failedArticles: decision.articleResults.filter((a) => a.status === "fail").map((a) => a.article),
        finalReason: decision.finalReason,
      },
    ),
  );

  if (decision.decision === "blocked") {
    events.push(
      makeAuditEvent(
        "COMMAND_BLOCKED",
        `Command blocked: ${decision.finalReason}`,
        "blocked",
        t0,
        command.id,
        { blockReason: decision.finalReason },
      ),
    );
  } else if (decision.decision === "approved-for-simulation") {
    events.push(
      makeAuditEvent("SIMULATION_STARTED", `Simulation started for ${command.deviceId}`, "info", t0, command.id),
    );
    events.push(
      makeAuditEvent(
        "SIMULATION_COMPLETED",
        `Simulation completed: ${command.explanation}`,
        "success",
        t0,
        command.id,
        { simulatorState: simState },
      ),
    );
    events.push(
      makeAuditEvent(
        "STATE_CHANGED",
        `Device state updated — ledOn:${simState.ledOn}, servo:${simState.servoAngle}°, camera:${simState.cameraMode}`,
        "success",
        t0,
        command.id,
      ),
    );
  } else {
    events.push(
      makeAuditEvent(
        "SAFETY_EVALUATED",
        `Command requires human review: ${decision.finalReason}`,
        "warning",
        t0,
        command.id,
      ),
    );
  }

  return events;
}

router.post("/parse-command", async (req, res) => {
  const logicalTime = nextLogicalTime();
  const commandId = `cmd-${uid()}`;

  try {
    const body = ParseCommandBody.parse(req.body);
    const text = body.text;

    const hasGemini = !!process.env.GEMINI_API_KEY;
    let parserMode: ParserMode = hasGemini ? "gemini" : "mock";
    let command: DeviceCommand;

    try {
      command = hasGemini ? await geminiParse(text, commandId) : mockParse(text, commandId);
    } catch {
      command = mockParse(text, commandId);
      parserMode = "fallback";
    }

    const safetyDecision = evaluateGovernance(command, logicalTime);
    const simState = applySimulation(command, safetyDecision, logicalTime);
    const auditEvents = buildAuditEvents(command, safetyDecision, simState, text, parserMode);

    const confidence =
      command.deviceType === "unknown" ? 0.35 : command.safetyLevel === "blocked" ? 0.9 : 0.92;
    const notes: string[] = [];
    if (parserMode === "fallback") notes.push("Gemini parsing failed; deterministic fallback parser used");
    if (!hasGemini) notes.push("No GEMINI_API_KEY — using mock parser");
    if (command.safetyLevel === "caution") notes.push("Command classified as caution — human review advised");

    res.json({
      ok: true,
      data: {
        command,
        safetyDecision,
        parserMode,
        confidence,
        notes,
        simulatorState: simState,
        auditEvents,
      },
    });
  } catch (err) {
    const errEvent = makeAuditEvent("ERROR_RECORDED", `Parse error: ${String(err)}`, "warning", logicalTime, commandId);
    res.status(400).json({ ok: false, error: "Invalid request", detail: String(err), auditEvent: errEvent });
  }
});

export default router;
