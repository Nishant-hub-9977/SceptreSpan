// ── Parser Provider Configuration ────────────────────────────────────────────
// Lightweight provider selection utility. No hardcoded keys. Reads env vars only.
// ─────────────────────────────────────────────────────────────────────────────

export type ProviderLabel = "azure" | "gemini" | "mock";

export interface ProviderConfig {
  label: ProviderLabel;
  apiKey: string;
  endpoint?: string;
  deploymentName?: string;
  modelName?: string;
}

export interface NormalizedParseResult {
  deviceType: string;
  deviceId: string;
  action: string;
  target: string | null;
  value: string | null;
  durationMs: number | null;
  safetyLevel: string;
  requiresHardware: boolean;
  simulatorSupported: boolean;
  explanation: string;
  confidence: number;
  provider: ProviderLabel;
  // Normalized aliases for consistent consumer access
  intent: string;
  device: string;
  parameters: Record<string, unknown> | null;
  riskLevel: string;
}

export function detectAvailableProvider(
  requestedMode?: string,
): ProviderLabel {
  if (requestedMode === "mock") return "mock";
  if (requestedMode === "azure") return "azure";
  if (requestedMode === "gemini") return "gemini";

  // Auto-detect: prefer Azure > Gemini > Mock
  if (process.env.AZURE_OPENAI_API_KEY && process.env.AZURE_OPENAI_ENDPOINT) {
    return "azure";
  }
  if (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY) {
    return "gemini";
  }
  return "mock";
}

export function getProviderConfig(label: ProviderLabel): ProviderConfig | null {
  if (label === "azure") {
    const apiKey = process.env.AZURE_OPENAI_API_KEY ?? "";
    const endpoint = process.env.AZURE_OPENAI_ENDPOINT ?? "";
    const deploymentName = process.env.AZURE_OPENAI_DEPLOYMENT_NAME ?? "";
    const modelName = process.env.AZURE_OPENAI_MODEL ?? "gpt-4o-mini";
    if (!apiKey || !endpoint) return null;
    return { label: "azure", apiKey, endpoint, deploymentName, modelName };
  }
  if (label === "gemini") {
    const apiKey = process.env.GEMINI_API_KEY ?? process.env.GOOGLE_API_KEY ?? "";
    if (!apiKey) return null;
    return { label: "gemini", apiKey };
  }
  return { label: "mock", apiKey: "" };
}

export function buildPrompt(command: string): string {
  return `You are a command parser for a governed edge-device control system. Parse this natural-language command into structured JSON.

Command: "${command}"

Supported device types: arduino, esp32, raspberry-pi, servo, sensor, security-camera, unknown
Safety levels: safe (simulator-supported, no hardware needed), caution (uncertain/hazardous), blocked (unsafe/hardware-required)

Return ONLY valid JSON (no markdown, no explanation):
{
  "deviceType": "<type>",
  "deviceId": "<specific device id>",
  "action": "<action identifier>",
  "target": "<target or null>",
  "value": "<value as string or null>",
  "durationMs": <number or null>,
  "safetyLevel": "<safe|caution|blocked>",
  "requiresHardware": <true|false>,
  "simulatorSupported": <true|false>,
  "explanation": "<one sentence>"
}`;
}

export function normalizeParseResult(
  raw: Record<string, unknown>,
  provider: ProviderLabel,
): NormalizedParseResult {
  const deviceType = String(raw.deviceType ?? "unknown");
  const deviceId = String(raw.deviceId ?? "unknown");
  const action = String(raw.action ?? "unknown");
  const safetyLevel = String(raw.safetyLevel ?? "caution");
  const explanation = String(raw.explanation ?? `Parsed by ${provider}`);

  const confidence =
    deviceType === "unknown"
      ? 0.35
      : safetyLevel === "blocked"
        ? 0.92
        : 0.94;

  const parameters: Record<string, unknown> | null =
    raw.target || raw.value || raw.durationMs
      ? {
          target: raw.target ? String(raw.target) : null,
          value: raw.value !== undefined && raw.value !== null ? String(raw.value) : null,
          durationMs: typeof raw.durationMs === "number" ? raw.durationMs : null,
        }
      : null;

  return {
    deviceType,
    deviceId,
    action,
    target: raw.target ? String(raw.target) : null,
    value: raw.value !== undefined && raw.value !== null ? String(raw.value) : null,
    durationMs: typeof raw.durationMs === "number" ? raw.durationMs : null,
    safetyLevel,
    requiresHardware: Boolean(raw.requiresHardware),
    simulatorSupported: Boolean(raw.simulatorSupported),
    explanation,
    confidence,
    provider,
    // Normalized aliases
    intent: action,
    device: deviceId,
    parameters,
    riskLevel: safetyLevel,
  };
}
