import { test, expect } from "@playwright/test";

test("Search button present @smoke", async ({ page }) => {
  await page.goto("/");
  expect(await page.title()).toBe(
    "Practice Software Testing - Toolshop - v5.0",
  );
  await expect(page.getByRole("button", { name: "Search" })).toBeVisible();
});
