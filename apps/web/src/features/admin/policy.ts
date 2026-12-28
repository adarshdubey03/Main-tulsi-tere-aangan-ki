import type { members } from "@/server/db/schema";

type Member = Pick<typeof members.$inferSelect, "status" | "role">;

// Pass a member loaded from the session, never a request body.
export function isActiveAdmin(member: Member | null) {
  return member?.status === "ACTIVE" && member.role === "ADMIN";
}
