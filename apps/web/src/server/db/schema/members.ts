import { pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const role = pgEnum("member_role", ["MEMBER", "ADMIN"]);
export const memberStatus = pgEnum("member_status", ["ACTIVE", "SUSPENDED"]);

// The identity adapter will add the verified user FK in the authentication PR.
export const members = pgTable("members", {
  id: uuid().defaultRandom().primaryKey(),
  userId: text("user_id").unique().notNull(),
  role: role().default("MEMBER").notNull(),
  status: memberStatus().default("ACTIVE").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});
