import { test, expect } from "@playwright/test";

test("Search button present @smoke", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Practice Software Testing - Toolshop/);
  await expect(page.getByRole("button", { name: "Search" })).toBeVisible();
});
