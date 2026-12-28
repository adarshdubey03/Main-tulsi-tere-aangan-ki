import { config } from "dotenv";
import { resolve } from "node:path";
import { z } from "zod";

config({ path: resolve(process.cwd(), "../../.env"), quiet: true });

export function databaseUrl(key: "DATABASE_URL" | "MIGRATION_DATABASE_URL" | "MATCHER_DATABASE_URL") {
  const result = z.string().url().regex(/^postgres(ql)?:\/\//).safeParse(process.env[key]);
  if (!result.success) throw new Error("Missing or invalid " + key);
  return result.data;
}
