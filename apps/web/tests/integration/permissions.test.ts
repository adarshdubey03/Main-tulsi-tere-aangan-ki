import { Pool } from "pg";
import { expect, test } from "vitest";
import { databaseUrl } from "../../src/server/env";

test("the matcher sees only public columns and web cannot edit the audit trail", async () => {
  const worker = new Pool({ connectionString: databaseUrl("MATCHER_DATABASE_URL") });
  const web = new Pool({ connectionString: databaseUrl("DATABASE_URL") });
  try {
    const result = await worker.query("SELECT * FROM matching_input LIMIT 0");
    expect(result.fields.map((field) => field.name)).toEqual([
      "id", "revision", "kind", "title", "description", "author_key", "category", "location", "event_date",
    ]);
    await expect(worker.query("SELECT proof FROM claims LIMIT 0")).rejects.toMatchObject({ code: "42501" });
    await expect(worker.query("SELECT * FROM members LIMIT 0")).rejects.toMatchObject({ code: "42501" });
    await expect(web.query("DELETE FROM audit_events WHERE false")).rejects.toMatchObject({ code: "42501" });
    const rows = await web.query("SELECT slug FROM locations WHERE slug = 'library'");
    expect(rows.rowCount).toBe(1);
  } finally {
    await Promise.all([worker.end(), web.end()]);
  }
});
