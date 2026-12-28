import { pgTable, text, timestamp, unique, uuid } from "drizzle-orm/pg-core";
import { members } from "./members";

export const notifications = pgTable("notifications", {
  id: uuid().defaultRandom().primaryKey(),
  recipientId: uuid("recipient_id").notNull().references(() => members.id),
  event: text().notNull(),
  targetId: uuid("target_id").notNull(),
  dedupeKey: text("dedupe_key").notNull(),
  readAt: timestamp("read_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
}, (t) => [unique("notification_once").on(t.recipientId, t.dedupeKey)]);
