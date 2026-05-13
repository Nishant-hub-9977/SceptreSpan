import { Router, type IRouter } from "express";

const router: IRouter = Router();

router.get("/healthz", (_req, res) => {
  const parserMode =
    process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY ? "gemini" : "mock";

  res.json({
    ok: true,
    service: "sceptrespan",
    version: "hackathon-auth-complete",
    auth: "replit",
    parserMode,
    persistenceMode: "database",
    hardwareMode: "disabled",
    safetyGate: "active",
    simulator: "active",
    auditTrail: "active",
    timestamp: new Date().toISOString(),
  });
});

export default router;
