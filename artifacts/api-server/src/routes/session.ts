import { Router, type IRouter, type Request, type Response } from "express";
import {
  getOrCreateSession,
  clearSession,
  getAuditEvents,
  getSessionInfo,
  getSimulatorState,
} from "../lib/sessionStore";

const router: IRouter = Router();

const COOKIE_NAME = "ss_sid";
const COOKIE_MAX_AGE = 24 * 60 * 60 * 1000; // 24 hours

export function getOrCreateSessionFromReq(req: Request, res: Response) {
  const rawId =
    (req.cookies as Record<string, string> | undefined)?.[COOKIE_NAME];
  const { sessionId, data, isNew } = getOrCreateSession(rawId);
  if (isNew || rawId !== sessionId) {
    res.cookie(COOKIE_NAME, sessionId, {
      httpOnly: true,
      sameSite: "lax",
      maxAge: COOKIE_MAX_AGE,
      secure: process.env.NODE_ENV === "production",
    });
  }
  return { sessionId, data };
}

router.get("/session", (req, res) => {
  const { sessionId } = getOrCreateSessionFromReq(req, res);
  const info = getSessionInfo(sessionId)!;
  const simulatorState = getSimulatorState(sessionId)!;
  res.json({ ok: true, data: { session: info, simulatorState } });
});

router.delete("/session", (req, res) => {
  const { sessionId } = getOrCreateSessionFromReq(req, res);
  clearSession(sessionId);
  res.json({ ok: true });
});

router.get("/audit", (req, res) => {
  const { sessionId } = getOrCreateSessionFromReq(req, res);
  const events = getAuditEvents(sessionId);
  res.json({ ok: true, data: events });
});

export { COOKIE_NAME };
export default router;
