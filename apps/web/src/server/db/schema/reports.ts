import { sql } from "drizzle-orm";
import { date, index, integer, pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { categories, locations } from "./catalog";
import { members } from "./members";

export const kind = pgEnum("report_kind", ["LOST", "FOUND"]);
export const reportStatus = pgEnum("report_status", [
  "OPEN", "RESERVED", "RESOLVED", "WITHDRAWN", "EXPIRED",
]);

export const reports = pgTable("reports", {
  id: uuid().defaultRandom().primaryKey(),
  authorId: uuid("author_id").notNull().references(() => members.id),
  kind: kind().notNull(),
  title: text().notNull(),
  description: text().notNull(),
  categoryId: uuid("category_id").notNull().references(() => categories.id),
  locationId: uuid("location_id").notNull().references(() => locations.id),
  eventDate: date("event_date").notNull(),
  status: reportStatus().default("OPEN").notNull(),
  revision: integer().default(1).notNull(),
  hiddenAt: timestamp("hidden_at", { withTimezone: true }),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
}, (t) => [
  index("visible_feed").on(t.kind, t.createdAt.desc(), t.id.desc())
    .where(sql`${t.status} = 'OPEN' AND ${t.hiddenAt} IS NULL`),
  index("area_kind_date").on(t.locationId, t.kind, t.eventDate),
]);
