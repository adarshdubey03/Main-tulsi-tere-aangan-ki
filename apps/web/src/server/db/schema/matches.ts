import { sql } from "drizzle-orm";
import { check, doublePrecision, integer, pgTable, primaryKey, text, uuid } from "drizzle-orm/pg-core";
import { reports } from "./reports";

export const matches = pgTable("matches", {
  lostId: uuid("lost_id").notNull().references(() => reports.id),
  foundId: uuid("found_id").notNull().references(() => reports.id),
  lostRevision: integer("lost_revision").notNull(),
  foundRevision: integer("found_revision").notNull(),
  score: doublePrecision().notNull(),
  algorithm: text().notNull(),
}, (t) => [
  primaryKey({ columns: [t.lostId, t.foundId] }),
  check("distinct_reports", sql`${t.lostId} <> ${t.foundId}`),
  check("cosine_range", sql`${t.score} BETWEEN 0 AND 1`),
]);
