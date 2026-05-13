import { Router, type IRouter } from "express";

const router: IRouter = Router();

router.get("/healthz", (_req, res) => {
  const parserMode = process.env.GEMINI_API_KEY ? "gemini" : "mock";
  res.json({
    ok: true,
    service: "sceptrespan",
    parserMode,
    hardwareMode: "disabled",
    safetyGate: "active",
    auditTrail: "active",
  });
});

export default router;
