import { jsonb, pgTable, timestamp, varchar } from "drizzle-orm/pg-core";

export const auditShareTokensTable = pgTable("audit_share_tokens", {
  token: varchar("token", { length: 64 }).primaryKey(),
  sessionId: varchar("session_id").notNull(),
  createdBy: varchar("created_by").notNull(),
  auditSnapshot: jsonb("audit_snapshot").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
});

export type AuditShareToken = typeof auditShareTokensTable.$inferSelect;
export type InsertAuditShareToken = typeof auditShareTokensTable.$inferInsert;
