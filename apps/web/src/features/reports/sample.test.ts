import { expect, test } from "vitest";
import { filterReports } from "./sample";

test("search intersects item type, campus area and case-insensitive terms", () => {
  expect(filterReports("  BLACK   case ", "Found", "Library")).toHaveLength(1);
  expect(filterReports("black", "", "Canteen")).toHaveLength(0);
  expect(filterReports("", "", "")).toHaveLength(6);
});
