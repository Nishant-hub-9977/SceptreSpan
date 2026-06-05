import { Router, type IRouter } from "express";
import { detectAvailableProvider } from "../lib/parserProviders";

const router: IRouter = Router();

router.get("/status", (_req, res) => {
  const parserMode = detectAvailableProvider("auto");
  res.json({ parserMode, persistenceMode: "database" });
});

export default router;
