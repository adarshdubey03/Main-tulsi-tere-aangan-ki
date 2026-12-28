import { readFile } from "node:fs/promises";
import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { databaseUrl } from "../src/server/env";

const pool = new Pool({ connectionString: databaseUrl("MIGRATION_DATABASE_URL") });
try {
  await migrate(drizzle(pool), { migrationsFolder: "./drizzle" });
  await pool.query(await readFile("../../infra/postgres/access.sql", "utf8"));
} finally {
  await pool.end();
}
