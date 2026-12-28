import { expect, test } from "@playwright/test";

test("browse and clear sample notices on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await expect(page.getByRole("article")).toHaveCount(6);
  await page.getByRole("button", { name: "Found" }).click();
  await page.getByLabel("Campus area").selectOption("Library");
  await expect(page.getByRole("article")).toHaveCount(1);
  await expect(page.getByText("Bluetooth earbuds box")).toBeVisible();
  await page.getByRole("searchbox").fill("notebook");
  await page.getByText("Clear filters").click();
  await expect(page.getByRole("article")).toHaveCount(6);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
});

test("both health endpoints respond", async ({ request }) => {
  for (const endpoint of ["live", "ready"]) {
    expect((await request.get("/api/health/" + endpoint)).status()).toBe(200);
  }
});
