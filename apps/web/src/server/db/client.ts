import "server-only";
import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { databaseUrl } from "../env";
import * as schema from "./schema";

const cache = globalThis as typeof globalThis & { portalPool?: Pool };

export function database() {
  const pool = cache.portalPool ??= new Pool({
    connectionString: databaseUrl("DATABASE_URL"),
    max: 8,
    connectionTimeoutMillis: 3000,
    query_timeout: 4000,
  });
  return drizzle(pool, { schema });
}
