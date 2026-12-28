import { boolean, pgTable, text, uuid } from "drizzle-orm/pg-core";

function catalog() {
  return {
    id: uuid().defaultRandom().primaryKey(),
    slug: text().notNull().unique(),
    label: text().notNull(),
    active: boolean().notNull().default(true),
  };
}

export const locations = pgTable("locations", catalog());
export const categories = pgTable("categories", catalog());
