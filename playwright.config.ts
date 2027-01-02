import { defineConfig, devices } from "@playwright/test";

// Local default is 3200: on some Windows machines 127.0.0.1:3000 is another
// service (Grafana here), and `reuseExistingServer` would treat that as the app.
const configuredPort = process.env.PLAYWRIGHT_PORT;
const port =
  configuredPort !== undefined && configuredPort !== ""
    ? configuredPort
    : process.env.CI === "true"
      ? "3000"
      : "3200";
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  retries: process.env.CI === "true" ? 2 : 0,
  reporter: process.env.CI === "true" ? [["html", { open: "never" }], ["github"]] : [["list"], ["html", { open: "never" }]],
  globalSetup: "./e2e/global-setup.ts",
  use: {
    baseURL,
    trace: "on-first-retry",
  },
  webServer: {
    command: `pnpm dev --hostname 127.0.0.1 --port ${port}`,
    url: baseURL,
    reuseExistingServer: process.env.CI !== "true",
    timeout: 120000,
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
