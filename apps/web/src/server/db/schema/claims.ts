import { sql } from "drizzle-orm";
import { pgEnum, pgTable, text, timestamp, uniqueIndex, uuid } from "drizzle-orm/pg-core";
import { members } from "./members";
import { reports } from "./reports";

export const claimStatus = pgEnum("claim_status", [
  "PENDING", "APPROVED", "REJECTED", "WITHDRAWN", "CANCELLED", "DISPUTED", "COMPLETED",
]);
export const claims = pgTable("claims", {
  id: uuid().defaultRandom().primaryKey(),
  foundId: uuid("found_id").notNull().references(() => reports.id),
  lostId: uuid("lost_id").references(() => reports.id),
  claimantId: uuid("claimant_id").notNull().references(() => members.id),
  proof: text().notNull(),
  status: claimStatus().default("PENDING").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
}, (t) => [
  uniqueIndex("reserved_found").on(t.foundId).where(sql`${t.status} IN ('APPROVED','DISPUTED')`),
  uniqueIndex("reserved_loss").on(t.lostId).where(sql`${t.status} IN ('APPROVED','DISPUTED')`),
  uniqueIndex("active_request").on(t.foundId, t.claimantId)
    .where(sql`${t.status} IN ('PENDING','APPROVED','DISPUTED')`),
]);
