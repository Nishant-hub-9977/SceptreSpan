import { Router, type IRouter } from "express";

const router: IRouter = Router();

router.get("/status", (_req, res) => {
  const parserMode =
    process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY ? "gemini" : "mock";
  res.json({ parserMode, persistenceMode: "server-session" });
});

export default router;
