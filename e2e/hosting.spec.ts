import { expect, test } from "@playwright/test";

test("hosting serves immutable build assets without exposing local configuration", async ({ page, request }) => {
  await page.goto("/");
  const script = await page.locator('script[src^="/_next/static/"]').first().getAttribute("src");
  expect(script).toBeTruthy();
  const asset = await request.get(script!);
  expect(asset.status()).toBe(200);
  expect(asset.headers()["cache-control"]).toContain("immutable");
  expect(asset.headers()["x-content-type-options"]).toBe("nosniff");
  for (const path of ["/.env.local", "/.dev.vars", "/.open-next/cloudflare/next-env.mjs"]) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
});
