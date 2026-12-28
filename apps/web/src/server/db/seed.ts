import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { databaseUrl } from "../env";
import { categories, locations } from "./schema";

const pool = new Pool({ connectionString: databaseUrl("MIGRATION_DATABASE_URL") });
try {
  await drizzle(pool).transaction(async (tx) => {
    await tx.insert(locations).values([
      { slug: "library", label: "Library" },
      { slug: "canteen", label: "Canteen" },
      { slug: "hostels", label: "Hostels" },
      { slug: "other", label: "Other" },
    ]).onConflictDoNothing();
    await tx.insert(categories).values([
      { slug: "electronics", label: "Electronics" },
      { slug: "documents", label: "Documents" },
      { slug: "accessories", label: "Accessories" },
      { slug: "other", label: "Other" },
    ]).onConflictDoNothing();
  });
} finally {
  await pool.end();
}
