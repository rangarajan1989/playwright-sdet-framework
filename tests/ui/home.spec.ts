import { test, expect } from "@playwright/test";
import { password, username } from "../../utils/Settings";
test("Search button present @smoke", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Practice Software Testing - Toolshop/);
  await expect(page.getByRole("button", { name: "Search" })).toBeVisible();
});

test("Test login functionality @smoke", async ({ page }) => {
  await page.goto("https://practicesoftwaretesting.com/auth/login");
  await page.getByRole("textbox", { name: "Email address *" }).fill(username!);
  await page.getByRole("textbox", { name: "Password *" }).fill(password!);
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page).toHaveURL("/admin/dashboard");
  await expect(
    page.getByRole("heading", { name: "Sales over the years" }),
  ).toBeVisible({ timeout: 3000 });
});
