import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [["html", { open: "never" }], ["list"]],
  use: {
    baseURL: process.env.BASE_URL ?? "https://practicesoftwaretesting.com",
    trace: "on-first-retry",
    headless: process.env.CI ? true : false,
    screenshot: "only-on-failure",
  },
  /* Configure projects for major browsers */
  projects: [
    {
      name: "ui",
      testDir: "./tests/ui",
      use: { ...devices["Desktop Chrome"] },
    },
    { name: "api", testDir: "./tests/api" },
    {
      name: "hybrid",
      testDir: "./tests/hybrid",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
