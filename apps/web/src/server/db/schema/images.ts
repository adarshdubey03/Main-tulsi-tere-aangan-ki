import { sql } from "drizzle-orm";
import { check, integer, pgTable, text, unique, uuid } from "drizzle-orm/pg-core";
import { members } from "./members";
import { reports } from "./reports";

export const images = pgTable("images", {
  id: uuid().defaultRandom().primaryKey(),
  uploaderId: uuid("uploader_id").notNull().references(() => members.id),
  reportId: uuid("report_id").references(() => reports.id),
  objectKey: text("object_key").notNull().unique(),
  position: integer(),
}, (t) => [
  unique("image_order").on(t.reportId, t.position),
  check("valid_position", sql`(${t.reportId} IS NULL AND ${t.position} IS NULL)
    OR (${t.reportId} IS NOT NULL AND ${t.position} IS NOT NULL AND ${t.position} BETWEEN 1 AND 3)`),
]);
