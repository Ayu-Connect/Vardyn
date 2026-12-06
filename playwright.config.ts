import { defineConfig, devices } from "@playwright/test";
const cloudflare = process.env.E2E_TARGET === "cloudflare";
const live = process.env.E2E_TARGET === "live";
const baseURL = live ? process.env.E2E_BASE_URL : cloudflare ? "http://127.0.0.1:8787" : "http://127.0.0.1:3000";
if (live && !baseURL?.startsWith("https://")) throw new Error("Live checks require an explicit HTTPS E2E_BASE_URL");
export default defineConfig({
  testDir: "./e2e",
  // Conversion regression includes a real POST expecting disabled credentials.
  // Keep that suite local; live smoke checks only browse and exercise demos.
  testMatch: live ? ["**/business.spec.ts", "**/site.spec.ts", "**/hosting.spec.ts", "**/removed-experience.spec.ts", "**/visual.spec.ts"] : undefined,
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 45000,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL,
    trace: "retain-on-failure",
    channel: "chromium",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: live ? undefined : {
    command: cloudflare ? "npm run cf:preview" : "npm run start",
    url: baseURL,
    reuseExistingServer: true,
    timeout: 120000,
  },
});
