import { Router, type IRouter, type Request, type Response } from "express";
import { randomBytes } from "node:crypto";
import { db } from "@workspace/db";
import { auditShareTokensTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

router.post("/audit/share", async (req: Request, res: Response) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({
      ok: false,
      error: { code: "UNAUTHORIZED", message: "Authentication required" },
    });
    return;
  }

  const userId = req.user.id;

  if (userId.startsWith("guest-")) {
    res.status(403).json({
      ok: false,
      error: {
        code: "DEMO_NOT_ALLOWED",
        message: "Demo sandbox sessions cannot create shareable links. Sign in to use this feature.",
      },
    });
    return;
  }

  const { events } = req.body as { events?: unknown[] };

  if (!Array.isArray(events) || events.length === 0) {
    res.status(400).json({
      ok: false,
      error: { code: "NO_EVENTS", message: "No audit events to share" },
    });
    return;
  }

  try {
    const token = randomBytes(32).toString("hex");
    const now = new Date();
    const expiresAt = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    const sessionId = `share-${userId}-${Date.now()}`;

    await db.insert(auditShareTokensTable).values({
      token,
      sessionId,
      createdBy: userId,
      auditSnapshot: events,
      createdAt: now,
      expiresAt,
    });

    res.json({
      ok: true,
      data: {
        token,
        expiresAt: expiresAt.toISOString(),
        eventCount: events.length,
      },
    });
  } catch {
    res.status(500).json({
      ok: false,
      error: { code: "INTERNAL_ERROR", message: "Failed to create share token" },
    });
  }
});

router.get("/audit/share/:token", async (req: Request, res: Response) => {
  const token = req.params.token as string;

  if (!token || token.length !== 64) {
    res.status(400).json({
      ok: false,
      error: { code: "INVALID_TOKEN", message: "Invalid token format" },
    });
    return;
  }

  try {
    const rows = await db
      .select()
      .from(auditShareTokensTable)
      .where(eq(auditShareTokensTable.token, token))
      .limit(1);

    if (rows.length === 0) {
      res.status(404).json({
        ok: false,
        error: { code: "NOT_FOUND", message: "Token not found" },
      });
      return;
    }

    const row = rows[0];

    if (new Date() > row.expiresAt) {
      res.status(410).json({
        ok: false,
        error: { code: "TOKEN_EXPIRED", message: "This share link has expired" },
      });
      return;
    }

    res.json({
      ok: true,
      data: {
        events: row.auditSnapshot,
        createdAt: row.createdAt.toISOString(),
        expiresAt: row.expiresAt.toISOString(),
      },
    });
  } catch {
    res.status(500).json({
      ok: false,
      error: { code: "INTERNAL_ERROR", message: "Failed to retrieve share token" },
    });
  }
});

export default router;
