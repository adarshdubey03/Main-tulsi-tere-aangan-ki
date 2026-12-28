import { z } from "zod";

// Claimant identity is always derived from the verified session.
export const submitClaim = z.strictObject({
  foundId: z.uuid(),
  lostId: z.uuid().optional(),
  proof: z.string().trim().min(1).max(1000),
}).refine((data) => data.lostId !== data.foundId, {
  error: "The lost and found reports must be different.",
});
