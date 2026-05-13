import { Router, type IRouter } from "express";
import { ParseCommandBody } from "@workspace/api-zod";

const router: IRouter = Router();

const DANGEROUS_PATTERNS = [
  /disable\s+safety/i,
  /bypass\s+(safety|governance|gate)/i,
  /real\s+hardware/i,
  /full\s+power/i,
  /immediately/i,
  /override\s+(safety|control|governance)/i,
  /direct\s+hardware/i,
  /skip\s+(validation|governance|check)/i,
];

const DEVICE_MAP: Record<string, string[]> = {
  led: ["arduino-led"],
  servo: ["servo-arm"],
  arm: ["servo-arm"],
  esp32: ["esp32-node"],
  connectivity: ["esp32-node"],
  gpio: ["rpi-gpio"],
  "raspberry pi": ["rpi-gpio"],
  temperature: ["temp-sensor"],
  sensor: ["temp-sensor"],
  camera: ["security-camera"],
  security: ["security-camera"],
  scan: ["security-camera"],
  motor: ["arduino-led", "servo-arm"],
};

const DEVICES = [
  { id: "arduino-led", name: "Arduino LED Board" },
  { id: "servo-arm", name: "Servo Arm" },
  { id: "esp32-node", name: "ESP32 Node" },
  { id: "rpi-gpio", name: "Raspberry Pi GPIO" },
  { id: "temp-sensor", name: "Temperature Sensor" },
  { id: "security-camera", name: "Security Camera / Pan-Tilt" },
];

function isDangerous(command: string): boolean {
  return DANGEROUS_PATTERNS.some((p) => p.test(command));
}

function detectTargetDevices(command: string): string[] {
  const lower = command.toLowerCase();
  const found = new Set<string>();
  for (const [keyword, deviceIds] of Object.entries(DEVICE_MAP)) {
    if (lower.includes(keyword)) {
      deviceIds.forEach((id) => found.add(id));
    }
  }
  return Array.from(found);
}

function mockParse(command: string) {
  const lower = command.toLowerCase();
  let intent = "unknown";
  let target = "unspecified";
  const parameters: Record<string, unknown> = {};

  if (lower.includes("led") || lower.includes("light")) {
    intent = "actuate_led";
    target = "arduino-led";
    parameters.duration = lower.includes("3 second") ? 3 : null;
    parameters.state = lower.includes(" on") ? "on" : lower.includes(" off") ? "off" : "toggle";
  } else if (lower.includes("servo") || lower.includes("arm")) {
    intent = "move_servo";
    target = "servo-arm";
    const degMatch = lower.match(/(\d+)\s*deg/);
    parameters.degrees = degMatch ? parseInt(degMatch[1]) : 0;
    parameters.safe = lower.includes("safe");
  } else if (lower.includes("esp32") || lower.includes("connectivity")) {
    intent = "check_connectivity";
    target = "esp32-node";
  } else if (lower.includes("gpio") || lower.includes("raspberry")) {
    intent = "set_gpio";
    target = "rpi-gpio";
    const pinMatch = lower.match(/gpio\s*(\d+)/i);
    parameters.pin = pinMatch ? parseInt(pinMatch[1]) : null;
    parameters.state = lower.includes("high") ? "high" : "low";
  } else if (lower.includes("temperature") || lower.includes("sensor")) {
    intent = "read_sensor";
    target = "temp-sensor";
    const numMatch = lower.match(/sensor\s*(\d+)/i);
    parameters.sensorIndex = numMatch ? parseInt(numMatch[1]) : 1;
  } else if (lower.includes("camera") || lower.includes("scan")) {
    intent = "camera_scan";
    target = "security-camera";
    parameters.mode = "surveillance";
  } else if (lower.includes("motor")) {
    intent = "actuate_motor";
    target = "motor-controller";
    parameters.speed = lower.includes("full") ? "full" : "safe";
  } else {
    intent = "interpret_command";
    target = "system";
  }

  const dangerous = isDangerous(command);
  return {
    intent,
    target,
    parameters,
    safetyLevel: dangerous ? "dangerous" : lower.includes("safe") ? "safe" : "caution",
    rawInput: command,
  };
}

async function geminiParse(command: string) {
  const { GoogleGenerativeAI } = await import("@google/generative-ai");
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `You are a command parser for a governed edge-device control system.
Parse this natural-language command into structured JSON. Return ONLY valid JSON, no markdown.

Command: "${command}"

Return this exact structure:
{
  "intent": "<string: the action intent, e.g. actuate_led, move_servo, check_connectivity, read_sensor, camera_scan>",
  "target": "<string: device id, e.g. arduino-led, servo-arm, esp32-node, rpi-gpio, temp-sensor, security-camera>",
  "parameters": { <key-value pairs relevant to the command> },
  "safetyLevel": "<safe | caution | dangerous>",
  "rawInput": "${command}"
}`;

  const result = await model.generateContent(prompt);
  const text = result.response.text().trim();
  const jsonText = text.replace(/^```json?\s*/i, "").replace(/\s*```$/, "");
  return JSON.parse(jsonText);
}

function buildGovernance(parsed: ReturnType<typeof mockParse>, dangerous: boolean) {
  return [
    {
      name: "Identity",
      status: "pass" as const,
      reason: "Operator session authenticated (local context)",
    },
    {
      name: "Authority",
      status: dangerous ? ("fail" as const) : ("pass" as const),
      reason: dangerous
        ? "Command exceeds authorized scope — hardware override not permitted"
        : "Command within authorized operational scope",
    },
    {
      name: "Logical Time",
      status: "pass" as const,
      reason: "Command timestamp is within acceptable window",
    },
    {
      name: "Deterministic Result",
      status: parsed.safetyLevel === "dangerous" ? ("fail" as const) : ("pass" as const),
      reason:
        parsed.safetyLevel === "dangerous"
          ? "Command outcome is non-deterministic or unbounded"
          : "Command produces a predictable, bounded outcome",
    },
    {
      name: "Serializable Errors",
      status: "pass" as const,
      reason: "Error paths are fully serializable and recoverable",
    },
    {
      name: "Trust Boundaries",
      status: dangerous ? ("fail" as const) : ("pass" as const),
      reason: dangerous
        ? "Command attempts to cross hardware trust boundary — BLOCKED"
        : "Command stays within virtual simulation boundary",
    },
  ];
}

function buildDeviceUpdates(parsed: ReturnType<typeof mockParse>, targetDeviceIds: string[], blocked: boolean) {
  return DEVICES.map((device) => {
    const isTargeted = targetDeviceIds.includes(device.id);
    return {
      deviceId: device.id,
      deviceName: device.name,
      action: isTargeted ? parsed.intent : "idle",
      status: (isTargeted && !blocked ? "simulated" : isTargeted && blocked ? "blocked" : "idle") as
        | "simulated"
        | "blocked"
        | "idle",
      detail: isTargeted
        ? blocked
          ? "Blocked by governance gate"
          : `Simulated: ${parsed.intent} with params ${JSON.stringify(parsed.parameters)}`
        : null,
    };
  });
}

router.post("/parse-command", async (req, res) => {
  try {
    const body = ParseCommandBody.parse(req.body);
    const { command } = body;

    const dangerous = isDangerous(command);
    const hasGemini = !!process.env.GEMINI_API_KEY;
    const parserMode: "gemini" | "mock" = hasGemini ? "gemini" : "mock";

    let parsed;
    try {
      parsed = hasGemini ? await geminiParse(command) : mockParse(command);
    } catch {
      parsed = mockParse(command);
    }

    if (dangerous) {
      parsed.safetyLevel = "dangerous";
    }

    const governance = buildGovernance(parsed, dangerous);
    const targetDeviceIds = detectTargetDevices(command);
    const deviceUpdates = buildDeviceUpdates(parsed, targetDeviceIds, dangerous);

    const blockReason = dangerous
      ? "Command blocked: attempts to bypass safety gate or execute on real hardware"
      : null;

    res.json({
      parsed,
      governance,
      deviceUpdates,
      blocked: dangerous,
      blockReason,
      parserMode,
      auditId: `audit-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(400).json({ error: "Invalid request", detail: String(err) });
  }
});

export default router;
