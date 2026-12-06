import { test, expect } from "@playwright/test";
test("capture consultation form, desktop narrative and spatial controls for visual review", async ({
  page,
}) => {
  test.setTimeout(90000);
  const isolated = ".site-header,.skip-link{visibility:hidden!important}";
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/contact");
  await page
    .locator(".discovery-form")
    .screenshot({ path: "qa/mobile-consultation-form.png", style: isolated });
  await page.goto("/experience");
  await page
    .locator(".spatial-context")
    .screenshot({ path: "qa/mobile-spatial-context.png", style: isolated });
  await page
    .locator(".spatial-controls")
    .screenshot({ path: "qa/mobile-spatial-controls.png", style: isolated });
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
      .screenshot({ path: `qa/desktop-${label}.png`, style: isolated });
  }
  await page.goto("/contact");
  await page
    .locator(".discovery-form")
    .screenshot({ path: "qa/desktop-consultation-form.png", style: isolated });
  await page.goto("/experience");
  await page
    .locator(".spatial-experience")
    .screenshot({ path: "qa/desktop-spatial.png", style: isolated });
  expect(
    await page.evaluate(
      () =>
        document.documentElement.scrollWidth <=
        document.documentElement.clientWidth + 1,
    ),
  ).toBe(true);
});
