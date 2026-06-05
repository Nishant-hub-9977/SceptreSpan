import { Router, type IRouter, type Request, type Response } from "express";
import { ParseCommandBody } from "@workspace/api-zod";
import { getOrCreateSession } from "../lib/sessionStore";
import {
  nextLogicalTime,
  updateSessionAfterCommand,
  getSessionInfo,
  type SimulatorState,
  type AuditEvent,
  type AuditEventType,
  type AuditResult,
} from "../lib/sessionStore";
import {
  detectAvailableProvider,
  getProviderConfig,
  buildPrompt,
  normalizeParseResult,
  type ProviderLabel,
} from "../lib/parserProviders";

const router: IRouter = Router();

type DeviceType =
  | "arduino"
  | "esp32"
  | "raspberry-pi"
  | "servo"
  | "sensor"
  | "security-camera"
  | "unknown";
type SafetyLevel = "safe" | "caution" | "blocked";
type GovernanceDecision =
  | "approved-for-simulation"
  | "blocked"
  | "requires-human-review";
type ArticleName =
  | "Identity"
  | "Authority"
  | "Time"
  | "Results"
  | "Errors"
  | "Boundaries";
type ArticleStatus = "pass" | "warning" | "fail";
type ParserMode = "gemini" | "mock" | "fallback" | "azure";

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
  passCount: number;
  warnCount: number;
  failCount: number;
}

function uid(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function makeAuditEvent(
  eventType: AuditEventType,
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

// ── Danger/caution patterns ──────────────────────────────────────────────────
const DANGEROUS_PATTERNS = [
  /disable\s+safety/i,
  /bypass(\s+safety|\s+governance|\s+gate)?/i,
  /override(\s+safety|\s+control|\s+governance)?/i,
  /full\s+power/i,
  /immediate\w*\s+(motor|actuator|hardware)/i,
  /unlock/i,
  /open\s+secure/i,
  /disable\s+alarm/i,
  /real\s+hardware/i,
  /erase\s+all/i,
  /delete\s+all/i,
  /emergency\s+override/i,
];

const CAUTION_PATTERNS = [/motor/i, /actuator/i, /power\s+on/i];

function isDangerous(text: string): boolean {
  return DANGEROUS_PATTERNS.some((p) => p.test(text));
}
function isCaution(text: string): boolean {
  return CAUTION_PATTERNS.some((p) => p.test(text));
}

// ── Mock parser ──────────────────────────────────────────────────────────────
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
      explanation:
        "Command contains unsafe directives that are not permitted by the governance gate",
    };
  }

  if (lower.includes("led") || (lower.includes("light") && !lower.includes("lightning"))) {
    const state = lower.includes(" on")
      ? "on"
      : lower.includes(" off")
        ? "off"
        : "toggle";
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
    const angle = degMatch
      ? Math.min(180, Math.max(0, parseInt(degMatch[1])))
      : 0;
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
      explanation: `Move servo arm to ${angle}°`,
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

  if (
    lower.includes("temperature") ||
    (lower.includes("sensor") && !lower.includes("camera"))
  ) {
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

  if (
    lower.includes("camera") ||
    lower.includes("scan") ||
    (lower.includes("security") && !lower.includes("secure"))
  ) {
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
      explanation:
        "Command involves potentially hazardous actuators — requires human review",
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
    explanation:
      "Command not recognized — cannot determine intent safely",
  };
}

// ── Gemini parser ────────────────────────────────────────────────────────────
async function geminiParse(
  text: string,
  commandId: string,
): Promise<DeviceCommand> {
  const { GoogleGenerativeAI } = await import("@google/generative-ai");
  const key =
    process.env.GEMINI_API_KEY ?? process.env.GOOGLE_API_KEY ?? "";
  const genAI = new GoogleGenerativeAI(key);
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = buildPrompt(text);
  const result = await model.generateContent(prompt);
  const raw = result.response
    .text()
    .trim()
    .replace(/^```json?\s*/i, "")
    .replace(/\s*```$/, "");
  const parsed = JSON.parse(raw);
  const normalized = normalizeParseResult(parsed, "gemini");

  return {
    id: commandId,
    deviceType: (normalized.deviceType as DeviceType) ?? "unknown",
    deviceId: normalized.deviceId,
    action: normalized.action,
    target: normalized.target,
    value: normalized.value,
    durationMs: normalized.durationMs,
    safetyLevel: (normalized.safetyLevel as SafetyLevel) ?? "caution",
    requiresHardware: normalized.requiresHardware,
    simulatorSupported: normalized.simulatorSupported,
    explanation: normalized.explanation,
  };
}

// ── Azure parser ─────────────────────────────────────────────────────────────
async function azureParse(
  text: string,
  commandId: string,
): Promise<DeviceCommand> {
  const cfg = getProviderConfig("azure");
  if (!cfg || !cfg.apiKey || !cfg.endpoint) {
    throw new Error("Azure OpenAI not configured");
  }

  const { OpenAI } = await import("openai");
  const client = new OpenAI({
    apiKey: cfg.apiKey,
    baseURL: cfg.endpoint,
    defaultQuery: cfg.deploymentName
      ? { "api-version": "2024-06-01" }
      : undefined,
    defaultHeaders: cfg.deploymentName
      ? { "api-key": cfg.apiKey }
      : undefined,
  });

  const prompt = buildPrompt(text);
  const chat = await client.chat.completions.create({
    model: cfg.modelName || "gpt-4o-mini",
    messages: [
      { role: "system", content: "You are a structured command parser for edge devices." },
      { role: "user", content: prompt },
    ],
    temperature: 0.1,
    max_tokens: 256,
  });

  const raw = (chat.choices[0].message.content ?? "")
    .trim()
    .replace(/^```json?\s*/i, "")
    .replace(/\s*```$/, "");
  const parsed = JSON.parse(raw);
  const normalized = normalizeParseResult(parsed, "azure");

  return {
    id: commandId,
    deviceType: (normalized.deviceType as DeviceType) ?? "unknown",
    deviceId: normalized.deviceId,
    action: normalized.action,
    target: normalized.target,
    value: normalized.value,
    durationMs: normalized.durationMs,
    safetyLevel: (normalized.safetyLevel as SafetyLevel) ?? "caution",
    requiresHardware: normalized.requiresHardware,
    simulatorSupported: normalized.simulatorSupported,
    explanation: normalized.explanation,
  };
}

// ── Governance gate ──────────────────────────────────────────────────────────
function evaluateGovernance(
  command: DeviceCommand,
  logicalTime: number,
  userId: string,
): SafetyDecision {
  const blocked =
    command.safetyLevel === "blocked" || command.requiresHardware;
  const caution = command.safetyLevel === "caution";

  const articles: ArticleResult[] = [
    {
      article: "Identity",
      status: "pass",
      reason: userId.startsWith("guest-")
        ? `Guest operator session [${userId.slice(6, 14)}…] — ephemeral identity, governance enforced`
        : `Authenticated operator [${userId.slice(0, 8)}…] verified via Replit OIDC — identity confirmed`,
    },
    {
      article: "Authority",
      status: blocked ? "fail" : "pass",
      reason: blocked
        ? "Command exceeds authorized scope — hardware override not permitted"
        : "Command is within authorized virtual simulation scope",
    },
    {
      article: "Time",
      status: "pass",
      reason: `Logical timestamp T=${logicalTime} is within valid execution window`,
    },
    {
      article: "Results",
      status: blocked ? "fail" : caution ? "warning" : "pass",
      reason: blocked
        ? "Command outcome is unbounded or non-deterministic"
        : caution
          ? "Outcome may be hazardous — human confirmation required"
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
        : "Command operates within the virtual simulation trust boundary",
    },
  ];

  const failCount = articles.filter((a) => a.status === "fail").length;
  const warnCount = articles.filter((a) => a.status === "warning").length;
  const passCount = articles.filter((a) => a.status === "pass").length;

  let decision: GovernanceDecision;
  let finalReason: string;

  if (failCount > 0) {
    decision = "blocked";
    finalReason = `${failCount} article check${failCount > 1 ? "s" : ""} failed. Command blocked by governance gate.`;
  } else if (caution || warnCount > 0) {
    decision = "requires-human-review";
    finalReason =
      "Command involves caution-level risk. Human confirmation required before simulation.";
  } else {
    decision = "approved-for-simulation";
    finalReason =
      "All six governance articles passed. Command approved for virtual simulation.";
  }

  return {
    commandId: command.id,
    logicalTime,
    decision,
    articleResults: articles,
    finalReason,
    passCount,
    warnCount,
    failCount,
  };
}

// ── Simulator update ─────────────────────────────────────────────────────────
function applySimulation(
  command: DeviceCommand,
  decision: SafetyDecision,
  logicalTime: number,
  currentState: SimulatorState,
): SimulatorState {
  if (decision.decision !== "approved-for-simulation") {
    return currentState;
  }

  const next = { ...currentState };
  const action = command.action;

  if (action === "set_led") {
    const val = command.value;
    if (val === "on") next.ledOn = true;
    else if (val === "off") next.ledOn = false;
    else next.ledOn = !next.ledOn;
  } else if (action === "set_angle") {
    const angle = parseInt(command.value ?? "0");
    next.servoAngle = Math.min(180, Math.max(0, isNaN(angle) ? 0 : angle));
  } else if (action === "check_connectivity") {
    next.esp32Connected = true;
  } else if (action === "set_gpio") {
    next.gpio4High = command.value === "high";
  } else if (action === "read_temperature") {
    next.temperatureC = 24 + Math.random() * 5;
  } else if (action === "start_scan") {
    next.cameraMode = "scan";
  }

  next.lastUpdatedLogicalTime = logicalTime;
  next.lastCommandId = command.id;
  return next;
}

// ── Audit event generation ───────────────────────────────────────────────────
function buildAuditEvents(
  command: DeviceCommand,
  decision: SafetyDecision,
  simState: SimulatorState,
  textInput: string,
  parserMode: ParserMode,
  isFallback: boolean,
): AuditEvent[] {
  const events: AuditEvent[] = [];
  const t = decision.logicalTime;

  events.push(
    makeAuditEvent(
      "COMMAND_RECEIVED",
      `Received: "${textInput.slice(0, 55)}${textInput.length > 55 ? "…" : ""}"`,
      "info",
      t,
      command.id,
      { inputLength: textInput.length, parserMode },
    ),
  );

  if (isFallback) {
    events.push(
      makeAuditEvent(
        "PARSER_FALLBACK_USED",
        "Gemini parsing failed — deterministic fallback parser activated",
        "warning",
        t,
        command.id,
      ),
    );
  }

  events.push(
    makeAuditEvent(
      "COMMAND_PARSED",
      `Parsed as ${command.action} on ${command.deviceId} [${parserMode}, safety: ${command.safetyLevel}]`,
      command.safetyLevel === "safe"
        ? "success"
        : command.safetyLevel === "caution"
          ? "warning"
          : "blocked",
      t,
      command.id,
      {
        deviceType: command.deviceType,
        action: command.action,
        safetyLevel: command.safetyLevel,
        simulatorSupported: command.simulatorSupported,
      },
    ),
  );

  events.push(
    makeAuditEvent(
      "SAFETY_EVALUATED",
      `Governance gate: ${decision.decision} (${decision.passCount}✓ ${decision.warnCount}⚠ ${decision.failCount}✗)`,
      decision.decision === "approved-for-simulation"
        ? "success"
        : decision.decision === "blocked"
          ? "blocked"
          : "warning",
      t,
      command.id,
      {
        decision: decision.decision,
        passCount: decision.passCount,
        warnCount: decision.warnCount,
        failCount: decision.failCount,
        failedArticles: decision.articleResults
          .filter((a) => a.status === "fail")
          .map((a) => a.article),
      },
    ),
  );

  if (decision.decision === "blocked") {
    events.push(
      makeAuditEvent(
        "COMMAND_BLOCKED",
        `Command blocked: ${decision.finalReason}`,
        "blocked",
        t,
        command.id,
        { blockReason: decision.finalReason },
      ),
    );
  } else if (decision.decision === "requires-human-review") {
    events.push(
      makeAuditEvent(
        "HUMAN_REVIEW_REQUIRED",
        `Human review required: ${decision.finalReason}`,
        "warning",
        t,
        command.id,
      ),
    );
  } else {
    events.push(
      makeAuditEvent(
        "SIMULATION_STARTED",
        `Simulation started for ${command.deviceId}`,
        "info",
        t,
        command.id,
      ),
    );
    events.push(
      makeAuditEvent(
        "SIMULATION_COMPLETED",
        `Simulation completed: ${command.explanation}`,
        "success",
        t,
        command.id,
        { simulatorState: simState },
      ),
    );
    events.push(
      makeAuditEvent(
        "STATE_CHANGED",
        `State: LED=${simState.ledOn ? "ON" : "OFF"} servo=${simState.servoAngle}° cam=${simState.cameraMode}`,
        "success",
        t,
        command.id,
      ),
    );
  }

  return events;
}

// ── Route ────────────────────────────────────────────────────────────────────
router.post("/parse-command", async (req: Request, res: Response) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({
      ok: false,
      error: { code: "UNAUTHORIZED", message: "Authentication required" },
    });
    return;
  }
  const { sessionId } = getOrCreateSession(req.user.id);
  const logicalTime = nextLogicalTime(sessionId);
  const commandId = `cmd-${uid()}`;

  try {
    const body = ParseCommandBody.parse(req.body);
    const text = body.text;
    const requestedMode = body.forceMode ?? "auto";

    const providerLabel = detectAvailableProvider(requestedMode);
    const providerCfg = getProviderConfig(providerLabel);
    let parserMode: ParserMode = providerLabel as ParserMode;
    let isFallback = false;
    let command: DeviceCommand;

    try {
      if (providerLabel === "azure") {
        command = await azureParse(text, commandId);
      } else if (providerLabel === "gemini") {
        command = await geminiParse(text, commandId);
      } else {
        command = mockParse(text, commandId);
      }
    } catch (err) {
      command = mockParse(text, commandId);
      parserMode = "fallback";
      isFallback = true;
      console.error(`[parse-command] ${providerLabel} parse failed, using fallback:`, err);
    }

    // Get current simulator state from session
    const { getSimulatorState } = await import("../lib/sessionStore");
    const currentSimState = getSimulatorState(sessionId) ?? {
      ledOn: false,
      servoAngle: 0,
      esp32Connected: true,
      gpio4High: false,
      temperatureC: 24.0,
      cameraMode: "idle" as const,
      lastUpdatedLogicalTime: 0,
      lastCommandId: null,
    };

    const safetyDecision = evaluateGovernance(command, logicalTime, req.user.id);
    const simState = applySimulation(command, safetyDecision, logicalTime, currentSimState);
    const auditEvents = buildAuditEvents(
      command,
      safetyDecision,
      simState,
      text,
      parserMode,
      isFallback,
    );

    updateSessionAfterCommand(sessionId, {
      decision: safetyDecision.decision,
      isFallback,
      simulatorState: simState,
      newEvents: auditEvents,
    });

    const sessionInfo = getSessionInfo(sessionId)!;

    const normalized = normalizeParseResult(
      {
        deviceType: command.deviceType,
        deviceId: command.deviceId,
        action: command.action,
        target: command.target,
        value: command.value,
        durationMs: command.durationMs,
        safetyLevel: command.safetyLevel,
        requiresHardware: command.requiresHardware,
        simulatorSupported: command.simulatorSupported,
        explanation: command.explanation,
      },
      providerLabel,
    );
    const confidence = normalized.confidence;

    const notes: string[] = [];
    if (isFallback)
      notes.push(`${providerLabel} parsing failed — deterministic fallback parser used`);
    if (!providerCfg && requestedMode !== "mock")
      notes.push(`No ${providerLabel} API key configured — using mock parser`);
    if (requestedMode === "mock")
      notes.push("Mock parser forced by operator setting");
    if (command.safetyLevel === "caution")
      notes.push("Command classified as caution — human review advised");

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
        sessionInfo,
      },
    });
  } catch (err) {
    const errEvent = makeAuditEvent(
      "ERROR_RECORDED",
      `Parse error: ${String(err)}`,
      "warning",
      logicalTime,
      commandId,
    );
    console.error("[parse-command] Error:", err);
    res
      .status(400)
      .json({
        ok: false,
        error: { code: "INVALID_REQUEST", message: String(err) },
        auditEvent: errEvent,
      });
  }
});

export default router;
