import { Router, type IRouter, type Request, type Response } from "express";
import {
  getOrCreateSession,
  clearSession as clearSessionStore,
  getAuditEvents,
  getSessionInfo,
  getSimulatorState,
} from "../lib/sessionStore";

const router: IRouter = Router();

function requireAuth(req: Request, res: Response): string | null {
  if (!req.isAuthenticated()) {
    res.status(401).json({
      ok: false,
      error: { code: "UNAUTHORIZED", message: "Authentication required" },
    });
    return null;
  }
  return req.user.id;
}

export function getOrCreateSessionFromReq(req: Request, _res: Response) {
  const userId = req.isAuthenticated() ? req.user.id : `anon-${Date.now()}`;
  const { sessionId, data } = getOrCreateSession(userId);
  return { sessionId, data };
}

router.get("/session", (req, res) => {
  const userId = requireAuth(req, res);
  if (!userId) return;
  const { sessionId } = getOrCreateSession(userId);
  const info = getSessionInfo(sessionId)!;
  const simulatorState = getSimulatorState(sessionId)!;
  res.json({ ok: true, data: { session: info, simulatorState } });
});

router.delete("/session", (req, res) => {
  const userId = requireAuth(req, res);
  if (!userId) return;
  const { sessionId } = getOrCreateSession(userId);
  clearSessionStore(sessionId);
  res.json({ ok: true });
});

router.get("/audit", (req, res) => {
  const userId = requireAuth(req, res);
  if (!userId) return;
  const { sessionId } = getOrCreateSession(userId);
  const events = getAuditEvents(sessionId);
  res.json({ ok: true, data: events });
});

export default router;
