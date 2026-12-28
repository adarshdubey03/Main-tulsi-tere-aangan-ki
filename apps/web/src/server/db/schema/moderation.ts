import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { members } from "./members";
import { reports } from "./reports";

export const flags = pgTable("flags", {
  id: uuid().defaultRandom().primaryKey(),
  reporterId: uuid("reporter_id").notNull().references(() => members.id),
  reportId: uuid("report_id").notNull().references(() => reports.id),
  reason: text().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});
export const auditEvents = pgTable("audit_events", {
  id: uuid().defaultRandom().primaryKey(),
  actorId: uuid("actor_id").notNull().references(() => members.id),
  action: text().notNull(),
  targetId: uuid("target_id").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});
