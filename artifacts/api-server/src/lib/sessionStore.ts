import { randomUUID } from "node:crypto";

export type CameraMode = "idle" | "scan" | "blocked";
export type GovernanceDecision =
  | "approved-for-simulation"
  | "blocked"
  | "requires-human-review";
export type ParserModePreference = "auto" | "mock";
export type AuditResult = "success" | "blocked" | "warning" | "info";
export type AuditEventType =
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

export interface SimulatorState {
  ledOn: boolean;
  servoAngle: number;
  esp32Connected: boolean;
  gpio4High: boolean;
  temperatureC: number;
  cameraMode: CameraMode;
  lastUpdatedLogicalTime: number;
  lastCommandId: string | null;
}

export interface AuditEvent {
  id: string;
  logicalTime: number;
  timestamp: string;
  eventType: AuditEventType;
  commandId: string | null;
  summary: string;
  result: AuditResult;
  details?: Record<string, unknown>;
}

export interface SessionInfo {
  sessionId: string;
  createdAt: string;
  updatedAt: string;
  totalCommands: number;
  approvedCount: number;
  blockedCount: number;
  reviewCount: number;
  fallbackCount: number;
  currentLogicalTime: number;
  parserModePreference: ParserModePreference;
  persistenceMode: "server-session";
}

interface SessionData {
  info: SessionInfo;
  simulatorState: SimulatorState;
  auditEvents: AuditEvent[];
  logicalClock: number;
}

const MAX_AUDIT_EVENTS = 250;

const store = new Map<string, SessionData>();

function freshSimulatorState(): SimulatorState {
  return {
    ledOn: false,
    servoAngle: 0,
    esp32Connected: true,
    gpio4High: false,
    temperatureC: 24 + Math.random() * 5,
    cameraMode: "idle",
    lastUpdatedLogicalTime: 0,
    lastCommandId: null,
  };
}

export function getOrCreateSession(sessionId: string | undefined): {
  sessionId: string;
  data: SessionData;
  isNew: boolean;
} {
  if (sessionId && store.has(sessionId)) {
    return { sessionId, data: store.get(sessionId)!, isNew: false };
  }
  const newId = sessionId ? sessionId : randomUUID();
  const now = new Date().toISOString();
  const data: SessionData = {
    info: {
      sessionId: newId,
      createdAt: now,
      updatedAt: now,
      totalCommands: 0,
      approvedCount: 0,
      blockedCount: 0,
      reviewCount: 0,
      fallbackCount: 0,
      currentLogicalTime: 0,
      parserModePreference: "auto",
      persistenceMode: "server-session",
    },
    simulatorState: freshSimulatorState(),
    auditEvents: [],
    logicalClock: 0,
  };
  store.set(newId, data);
  return { sessionId: newId, data, isNew: true };
}

export function nextLogicalTime(sessionId: string): number {
  const data = store.get(sessionId);
  if (!data) return 1;
  data.logicalClock++;
  data.info.currentLogicalTime = data.logicalClock;
  return data.logicalClock;
}

export function updateSessionAfterCommand(
  sessionId: string,
  opts: {
    decision: GovernanceDecision;
    isFallback: boolean;
    simulatorState: SimulatorState;
    newEvents: AuditEvent[];
  },
) {
  const data = store.get(sessionId);
  if (!data) return;
  data.info.totalCommands++;
  if (opts.decision === "approved-for-simulation") data.info.approvedCount++;
  else if (opts.decision === "blocked") data.info.blockedCount++;
  else data.info.reviewCount++;
  if (opts.isFallback) data.info.fallbackCount++;
  data.info.updatedAt = new Date().toISOString();
  data.simulatorState = opts.simulatorState;
  data.auditEvents = [
    ...opts.newEvents,
    ...data.auditEvents,
  ].slice(0, MAX_AUDIT_EVENTS);
}

export function clearSession(sessionId: string): void {
  const data = store.get(sessionId);
  if (!data) return;
  const now = new Date().toISOString();
  const clearEvent: AuditEvent = {
    id: `evt-clear-${Date.now()}`,
    logicalTime: data.logicalClock,
    timestamp: now,
    eventType: "SESSION_CLEARED",
    commandId: null,
    summary: "Session cleared by operator",
    result: "info",
  };
  data.info.totalCommands = 0;
  data.info.approvedCount = 0;
  data.info.blockedCount = 0;
  data.info.reviewCount = 0;
  data.info.fallbackCount = 0;
  data.info.updatedAt = now;
  data.simulatorState = freshSimulatorState();
  data.auditEvents = [clearEvent];
  data.logicalClock = 0;
  data.info.currentLogicalTime = 0;
}

export function getSessionInfo(sessionId: string): SessionInfo | null {
  return store.get(sessionId)?.info ?? null;
}

export function getSimulatorState(sessionId: string): SimulatorState | null {
  return store.get(sessionId)?.simulatorState ?? null;
}

export function getAuditEvents(sessionId: string): AuditEvent[] {
  return store.get(sessionId)?.auditEvents ?? [];
}

export function setParserModePreference(
  sessionId: string,
  mode: ParserModePreference,
) {
  const data = store.get(sessionId);
  if (data) data.info.parserModePreference = mode;
}

export function getSessionData(sessionId: string): SessionData | null {
  return store.get(sessionId) ?? null;
}
