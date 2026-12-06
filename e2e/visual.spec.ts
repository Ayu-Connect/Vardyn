import { test, expect } from "@playwright/test";
const artifacts = process.env.E2E_TARGET === "live" ? "qa/cloudflare-live" : process.env.E2E_TARGET === "cloudflare" ? "qa/cloudflare" : "qa/no-spatial";
test("capture consultation form, desktop narrative for visual review", async ({
  page,
}) => {
  test.setTimeout(90000);
  const isolated = ".site-header,.skip-link{visibility:hidden!important}";
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/contact");
  await page
    .locator(".discovery-form")
    .screenshot({ path: `${artifacts}/mobile-consultation-form.png`, style: isolated });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  for (const [label, selector] of [
    ["manifesto", ".manifesto"],
    ["capabilities", ".capability-explorer"],
    ["architecture", ".bd-architecture"],
    ["simulator", ".bd-simulator"],
    ["aegis", ".bd-aegis"],
    ["approach", ".approach-story"],
  ]) {
    await page
      .locator(selector)
      .screenshot({ path: `${artifacts}/desktop-${label}.png`, style: isolated });
  }
  await page.goto("/contact");
  await page
    .locator(".discovery-form")
    .screenshot({ path: `${artifacts}/desktop-consultation-form.png`, style: isolated });
  expect(
    await page.evaluate(
      () =>
        document.documentElement.scrollWidth <=
        document.documentElement.clientWidth + 1,
    ),
  ).toBe(true);
});
