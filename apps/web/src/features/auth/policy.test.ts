import { expect, test } from "vitest";
import { isActiveAdmin } from "../admin/policy";
import { submitClaim } from "../claims/schema";
import { markRead } from "../notifications/schema";
import { isAllowedMailbox } from "./policy";

test("only exact configured email domains are eligible", () => {
  const list = "students.example.test, dept.example.test";
  expect(isAllowedMailbox("Alice@DEPT.example.test", list)).toBe(true);
  expect(isAllowedMailbox("a@dept.example.test.example.com", list)).toBe(false);
  expect(isAllowedMailbox("a@sub.dept.example.test", list)).toBe(false);
  expect(isAllowedMailbox("a@dept.example.test", "")).toBe(false);
});

test("admin grants require a current active member", () => {
  expect(isActiveAdmin(null)).toBe(false);
  expect(isActiveAdmin({ status: "SUSPENDED", role: "ADMIN" })).toBe(false);
  expect(isActiveAdmin({ status: "ACTIVE", role: "MEMBER" })).toBe(false);
  expect(isActiveAdmin({ status: "ACTIVE", role: "ADMIN" })).toBe(true);
});

test("request schemas exclude user identities", () => {
  const id = "00000000-0000-4000-8000-000000000001";
  const claim = { foundId: id, proof: "An identifying mark" };
  expect(submitClaim.safeParse(claim).success).toBe(true);
  expect(submitClaim.safeParse({ ...claim, claimantId: id }).success).toBe(false);
  expect(submitClaim.safeParse({ ...claim, lostId: id }).success).toBe(false);
  expect(markRead.safeParse({ notificationId: id, recipientId: id }).success).toBe(false);
});
