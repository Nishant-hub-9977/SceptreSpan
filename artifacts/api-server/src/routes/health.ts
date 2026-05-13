import { Router, type IRouter } from "express";

const router: IRouter = Router();

function healthPayload() {
  const parser =
    process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY ? "gemini" : "mock";

  return {
    ok: true,
    service: "sceptrespan",
    version: "1.0.0",
    parser,
    safetyGate: "active",
    simulator: "active",
    hardwareAdapter: "gated",
    auditTrail: "active",
    session: "database",
    timestamp: new Date().toISOString(),
  };
}

router.get("/health", (_req, res) => {
  res.json(healthPayload());
});

router.get("/healthz", (_req, res) => {
  res.json(healthPayload());
});

export default router;
