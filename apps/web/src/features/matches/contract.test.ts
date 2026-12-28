import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import Ajv from "ajv";
import { expect, test } from "vitest";

function fixture(name: string) {
  return JSON.parse(readFileSync(resolve("../../contracts/matching", name), "utf8"));
}
const validate = new Ajv().compile(fixture("v1.schema.json"));

test("both runtimes share a strict matching contract", () => {
  const input = fixture("sample-input.json");
  const output = fixture("sample-output.json");
  expect(validate(input)).toBe(true);
  expect(validate(output)).toBe(true);
  input.reports[0].email = "sample@example.test";
  expect(validate(input)).toBe(false);
  output.matches[0].score = 2;
  expect(validate(output)).toBe(false);
});
