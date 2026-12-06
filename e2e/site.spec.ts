import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const artifacts = process.env.E2E_TARGET === "live" ? "qa/cloudflare-live" : process.env.E2E_TARGET === "cloudflare" ? "qa/cloudflare" : "qa/no-spatial";
const routes = [
  "/",
  "/capabilities",
  "/capabilities/engineering",
  "/capabilities/intelligence",
  "/capabilities/growth",
  "/capabilities/operations",
  "/capabilities/scale",
  "/industries",
  "/approach",
  "/work",
  "/labs",
  "/company",
  "/insights",
  "/aegis-ai",
  "/contact",
  "/privacy",
  "/terms",
];
test("all required routes have unique metadata, meaningful content and resolving internal links", async ({
  page,
  request,
}) => {
  const titles = new Set<string>(),
    links = new Set<string>();
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
    await expect(page.locator("main h1"), route).toHaveCount(1);
    expect((await page.locator("main").innerText()).length).toBeGreaterThan(
      250,
    );
    const title = await page.title();
    expect(titles.has(title), `unique title ${title}`).toBe(false);
    titles.add(title);
    expect(
      await page.locator('meta[name="description"]').getAttribute("content"),
    ).toBeTruthy();
    expect(
      await page.locator('link[rel="canonical"]').getAttribute("href"),
    ).toContain(route);
    if (process.env.E2E_EXPECTED_ORIGIN) {
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      expect(new URL(canonical!).origin).toBe(process.env.E2E_EXPECTED_ORIGIN);
    }
    for (const href of await page
      .locator('a[href^="/"]')
      .evaluateAll((els) => els.map((el) => el.getAttribute("href")!))) {
      links.add(href.split("#")[0].split("?")[0]);
    }
  }
  for (const href of links) {
    expect((await request.get(href)).status(), href).toBe(200);
  }
  expect((await request.get("/sitemap.xml")).status()).toBe(200);
  expect((await request.get("/robots.txt")).status()).toBe(200);
  expect((await request.get("/opengraph-image")).status()).toBe(200);
});
test("desktop mega menu, Escape focus and keyboard capability tabs work", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const toggle = page.getByRole("button", {
    name: "Capabilities",
    exact: true,
  });
  await toggle.click();
  await expect(
    page.getByRole("navigation", { name: "Capabilities", exact: true }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  const build = page.getByRole("tab", { name: "Build", exact: true });
  await build.focus();
  await page.keyboard.press("ArrowRight");
  await expect(
    page.getByRole("tab", { name: "Automate", exact: true }),
  ).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel")).toContainText(
    "Intelligence in the everyday.",
  );
});
test("mobile menu navigates and closes, skip link works", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await expect(
    page.getByRole("navigation", { name: "Mobile navigation" }),
  ).toBeVisible();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "Industries", exact: true })
    .click();
  await expect(page).toHaveURL(/\/industries$/);
  await expect(
    page.getByRole("button", { name: "Open navigation menu" }),
  ).toHaveAttribute("aria-expanded", "false");
});
test("homepage and key routes have no serious automated accessibility findings", async ({
  page,
}, testInfo) => {
  const results = [];
  for (const path of ["/", "/contact", "/aegis-ai"]) {
    await page.goto(path);
    const audit = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    results.push({ path, violations: audit.violations });
    expect(
      audit.violations.filter(
        (v) => v.impact === "critical" || v.impact === "serious",
      ),
      path,
    ).toEqual([]);
  }
  await testInfo.attach("accessibility-results", {
    body: JSON.stringify(results, null, 2),
    contentType: "application/json",
  });
});
test("six responsive viewports and key sections have no horizontal overflow or console errors", async ({
  page,
}, testInfo) => {
  test.setTimeout(120000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (entry) => {
    if (entry.type() === "error") errors.push(entry.text());
  });
  const requests: string[] = [];
  page.on("response", (r) => {
    if (r.status() >= 400 && r.url().startsWith("http://127.0.0.1:3000"))
      requests.push(`${r.status()} ${r.url()}`);
  });
  for (const [width, height] of [
    [1920, 1080],
    [1440, 900],
    [1280, 720],
    [768, 1024],
    [390, 844],
    [360, 800],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator("h1")).toBeVisible();
    await page.screenshot({ path: `${artifacts}/home-${width}x${height}.png` });
    const overflow = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      client: document.documentElement.clientWidth,
    }));
    expect(overflow.scroll, `${width}px viewport`).toBeLessThanOrEqual(
      overflow.client + 1,
    );
  }
  for (const [label, selector] of [
    ["manifesto", ".manifesto"],
    ["capabilities", ".capability-explorer"],
    ["discovery", ".bd-discovery"],
    ["architecture", ".bd-architecture"],
    ["simulator", ".bd-simulator"],
    ["aegis", ".bd-aegis"],
    ["industries", ".industry-list"],
    ["footer", ".site-footer"],
  ]) {
    await page.locator(selector).scrollIntoViewIfNeeded();
    await page
      .locator(selector)
      .screenshot({
        path: `${artifacts}/mobile-${label}.png`,
        style: ".site-header,.skip-link{visibility:hidden!important}",
      });
  }
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await page.screenshot({ path: `${artifacts}/mobile-menu.png` });
  await page.keyboard.press("Escape");
  for (const path of ["/contact", "/capabilities/engineering"]) {
    await page.goto(path);
    await page.screenshot({ path: `${artifacts}/mobile-${path.split("/").pop()}.png` });
    expect(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth <=
          document.documentElement.clientWidth + 1,
      ),
      path,
    ).toBe(true);
  }
  expect(errors).toEqual([]);
  expect(requests).toEqual([]);
  await testInfo.attach("console-network", {
    body: JSON.stringify({ errors, requests }),
    contentType: "application/json",
  });
});
