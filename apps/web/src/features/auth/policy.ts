import { z } from "zod";

// Callers must still verify mailbox ownership. Empty configuration denies everyone.
export function isAllowedMailbox(address: string, domains: string): boolean {
  const email = z.email().safeParse(address.trim().toLowerCase());
  if (!email.success) return false;
  const domain = email.data.split("@")[1];
  return domains.split(",").some((value) => value.trim().toLowerCase() === domain);
}
