import { expect, test, type Page } from "@playwright/test";

declare global {
  interface Window {
    __spatialCameraProbe: {
      calls: number;
      stops: number;
      resolve?: () => void;
    };
    __spatialCoreProbes: number;
  }
}

const explorer = (page: Page) =>
  page.getByRole("group", { name: /^Spatial explorer\./ });
const panel = (page: Page) => page.locator(".spatial-context");
const stateLabel = (page: Page) => page.locator(".spatial-stage-label");
const assetRequest = (url: string) =>
  /cdn\.jsdelivr\.net\/npm\/@mediapipe|storage\.googleapis\.com\/mediapipe-models/.test(
    url,
  );

test("spatial explorer supports six conventional capability selections, navigation and reset", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/experience");
  await expect(explorer(page)).toBeVisible();
  const choices = [
    ["Build", "Digital Engineering"],
    ["Automate", "Artificial Intelligence"],
    ["Grow", "Growth & Acquisition"],
    ["Connect", "Business Operations"],
    ["Scale", "Cloud & Scalability"],
    ["Manage", "Aegis AI"],
  ];
  for (const [verb, title] of choices) {
    const choice = page
      .locator(".spatial-capabilities")
      .getByRole("button", { name: verb, exact: true });
    await choice.click();
    await expect(choice).toHaveAttribute("aria-pressed", "true");
    await expect(
      panel(page).getByRole("heading", { name: title, exact: true }),
    ).toBeVisible();
    await expect(panel(page).getByRole("link")).toHaveAttribute(
      "href",
      verb === "Manage"
        ? "/aegis-ai"
        : `/capabilities/${({ Build: "engineering", Automate: "intelligence", Grow: "growth", Connect: "operations", Scale: "scale" } as Record<string, string>)[verb]}`,
    );
  }
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await expect(
    panel(page).getByRole("heading", {
      name: "Digital Engineering",
      exact: true,
    }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Previous", exact: true }).click();
  await expect(
    panel(page).getByRole("heading", { name: "Aegis AI", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Zoom in", exact: true }).click();
  await expect(stateLabel(page)).toContainText("110% view");
  await page.getByRole("button", { name: "Zoom out", exact: true }).click();
  await expect(stateLabel(page)).toContainText("100% view");
  await page.getByRole("button", { name: "Reset view", exact: true }).click();
  await expect(
    panel(page).getByRole("heading", {
      name: "Digital Engineering",
      exact: true,
    }),
  ).toBeVisible();
  await expect(stateLabel(page)).toContainText("Idle");
  await page
    .getByRole("link", { name: "Exit experience", exact: true })
    .click();
  await expect(page).toHaveURL(/\/capabilities$/);
  expect(errors).toEqual([]);
});

test("spatial keyboard controls navigate, zoom, rotate, release and reset", async ({
  page,
}) => {
  await page.goto("/experience");
  const scene = explorer(page);
  await scene.focus();
  await expect(scene).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(
    panel(page).getByRole("heading", {
      name: "Artificial Intelligence",
      exact: true,
    }),
  ).toBeVisible();
  await page.keyboard.press("ArrowLeft");
  await expect(
    panel(page).getByRole("heading", {
      name: "Digital Engineering",
      exact: true,
    }),
  ).toBeVisible();
  await page.keyboard.press("=");
  await expect(stateLabel(page)).toContainText("110% view");
  await page.keyboard.down("d");
  await expect(stateLabel(page)).toContainText("Rotating");
  await page.keyboard.up("d");
  await expect(stateLabel(page)).toContainText("Idle");
  await page.keyboard.press("Escape");
  await page.keyboard.press("r");
  await expect(stateLabel(page)).toContainText("100% view");
  await expect(
    page
      .locator(".spatial-capabilities")
      .getByRole("button", { name: "Build", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
});

test("no camera or remote hand-tracking assets are requested before explicit consent, and denial is safe", async ({
  page,
}) => {
  const assets: string[] = [];
  page.on("request", (request) => {
    if (assetRequest(request.url())) assets.push(request.url());
  });
  await page.addInitScript(() => {
    window.__spatialCameraProbe = { calls: 0, stops: 0 };
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      value: {
        getUserMedia: async () => {
          window.__spatialCameraProbe.calls += 1;
          throw new DOMException("Denied by browser test", "NotAllowedError");
        },
      },
    });
  });
  await page.goto("/experience");
  await expect(explorer(page)).toBeVisible();
  expect(await page.evaluate(() => window.__spatialCameraProbe.calls)).toBe(0);
  expect(assets).toEqual([]);
  await page
    .getByRole("button", { name: "Gesture controls", exact: true })
    .click();
  await expect(
    page.getByText("Hand tracking runs locally in your browser.", {
      exact: false,
    }),
  ).toBeVisible();
  expect(await page.evaluate(() => window.__spatialCameraProbe.calls)).toBe(0);
  expect(assets).toEqual([]);
  await page
    .getByRole("button", { name: "Enable camera and calibrate", exact: true })
    .click();
  await expect(
    page.locator(".gesture-controls").getByRole("alert"),
  ).toContainText("Camera permission was denied");
  expect(await page.evaluate(() => window.__spatialCameraProbe.calls)).toBe(1);
  expect(assets).toEqual([]);
  await expect(
    page.getByRole("button", { name: "Turn camera off", exact: true }),
  ).toHaveCount(0);
  await page
    .locator(".spatial-capabilities")
    .getByRole("button", { name: "Manage", exact: true })
    .click();
  await expect(
    panel(page).getByRole("heading", { name: "Aegis AI", exact: true }),
  ).toBeVisible();
});

test("camera tracks are released when stopped during model loading", async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.__spatialCameraProbe = { calls: 0, stops: 0 };
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      value: {
        getUserMedia: async () => {
          window.__spatialCameraProbe.calls += 1;
          return {
            getTracks: () => [
              {
                stop: () => {
                  window.__spatialCameraProbe.stops += 1;
                },
              },
            ],
          };
        },
      },
    });
  });
  // Keep the actual model loader pending. This verifies stream cleanup without
  // pretending that synthetic tracks establish hand-tracking functionality.
  await page.route("https://cdn.jsdelivr.net/npm/@mediapipe/**", () => {});
  await page.goto("/experience");
  await page
    .getByRole("button", { name: "Gesture controls", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Enable camera and calibrate", exact: true })
    .click();
  await expect
    .poll(() => page.evaluate(() => window.__spatialCameraProbe.calls))
    .toBe(1);
  const cameraBar = page.locator(".gesture-camera-bar");
  await expect(cameraBar).toContainText("Camera active");
  await expect(cameraBar.getByRole("button", { name: "Turn camera off", exact: true })).toHaveCount(1);
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(cameraBar).toBeVisible();
  const barBounds = await cameraBar.boundingBox();
  const viewportHeight = await page.evaluate(() => window.innerHeight);
  expect(barBounds).not.toBeNull();
  expect(barBounds!.y).toBeGreaterThanOrEqual(0);
  expect(barBounds!.y + barBounds!.height).toBeLessThanOrEqual(viewportHeight);
  await page
    .getByRole("button", { name: "Turn camera off", exact: true })
    .click();
  await expect
    .poll(() => page.evaluate(() => window.__spatialCameraProbe.stops))
    .toBe(1);
  await expect(page.locator(".gesture-live")).toBeHidden();
  await expect(
    page.getByRole("button", { name: "Gesture controls", exact: true }),
  ).toBeVisible();
});

test("a camera granted after cancellation is immediately stopped", async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.__spatialCameraProbe = { calls: 0, stops: 0 };
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      value: {
        getUserMedia: () => {
          window.__spatialCameraProbe.calls += 1;
          return new Promise((resolve) => {
            window.__spatialCameraProbe.resolve = () =>
              resolve({
                getTracks: () => [
                  {
                    stop: () => {
                      window.__spatialCameraProbe.stops += 1;
                    },
                  },
                ],
              });
          });
        },
      },
    });
  });
  await page.goto("/experience");
  await page
    .getByRole("button", { name: "Gesture controls", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Enable camera and calibrate", exact: true })
    .click();
  await expect
    .poll(() => page.evaluate(() => window.__spatialCameraProbe.calls))
    .toBe(1);
  await page
    .getByRole("button", { name: "Turn camera off", exact: true })
    .click();
  await page.evaluate(() => window.__spatialCameraProbe.resolve?.());
  await expect
    .poll(() => page.evaluate(() => window.__spatialCameraProbe.stops))
    .toBe(1);
  await expect(page.locator(".gesture-live")).toBeHidden();
});

test("camera tracks are released when leaving the experience during model loading", async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.__spatialCameraProbe = { calls: 0, stops: 0 };
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      value: {
        getUserMedia: async () => {
          window.__spatialCameraProbe.calls += 1;
          return {
            getTracks: () => [
              {
                stop: () => {
                  window.__spatialCameraProbe.stops += 1;
                },
              },
            ],
          };
        },
      },
    });
  });
  await page.route("https://cdn.jsdelivr.net/npm/@mediapipe/**", () => {});
  await page.goto("/experience");
  await page
    .getByRole("button", { name: "Gesture controls", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Enable camera and calibrate", exact: true })
    .click();
  await expect
    .poll(() => page.evaluate(() => window.__spatialCameraProbe.calls))
    .toBe(1);
  await page
    .getByRole("link", { name: "Exit experience", exact: true })
    .click();
  await expect(page).toHaveURL(/\/capabilities$/);
  await expect
    .poll(() => page.evaluate(() => window.__spatialCameraProbe.stops))
    .toBe(1);
});

test("WebGL-unavailable and reduced-motion modes preserve usable conventional controls", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => {
    const native = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      contextType: string,
      ...args: unknown[]
    ) {
      if (
        contextType === "webgl" ||
        contextType === "webgl2" ||
        contextType === "experimental-webgl"
      )
        return null;
      return Reflect.apply(native, this, [contextType, ...args]);
    } as typeof HTMLCanvasElement.prototype.getContext;
  });
  await page.goto("/experience");
  await expect(
    page.getByRole("img", {
      name: /^Vardyn Core: interlocking architectural frames/,
    }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    ),
  ).toBe(true);
  await page
    .locator(".spatial-capabilities")
    .getByRole("button", { name: "Scale", exact: true })
    .click();
  await expect(
    panel(page).getByRole("heading", {
      name: "Cloud & Scalability",
      exact: true,
    }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Zoom in", exact: true }).click();
  await expect(stateLabel(page)).toContainText("110% view");
  await expect(page.locator(".core-visual canvas")).toHaveCount(0);
});

test("mouse dragging enters rotation and releases into a stable state", async ({
  page,
}) => {
  await page.goto("/experience");
  const scene = explorer(page);
  await scene.scrollIntoViewIfNeeded();
  const bounds = await scene.boundingBox();
  if (!bounds) throw new Error("Spatial stage has no measurable bounds");
  await page.mouse.move(
    bounds.x + bounds.width * 0.45,
    bounds.y + bounds.height * 0.45,
  );
  await page.mouse.down();
  await page.mouse.move(
    bounds.x + bounds.width * 0.56,
    bounds.y + bounds.height * 0.52,
    { steps: 8 },
  );
  await expect(stateLabel(page)).toContainText("Rotating");
  await page.mouse.up();
  await expect(stateLabel(page)).toContainText("Idle");
  await page.getByRole("button", { name: "Reset view", exact: true }).click();
  await expect(stateLabel(page)).toContainText("100% view");
});

test("browser-synthetic touch adapter events rotate, zoom and release without a camera", async ({
  page,
}) => {
  await page.goto("/experience");
  const scene = explorer(page);
  // These deliberately synthetic events exercise the shared input adapter.
  // They do not establish physical touch-device or webcam reliability.
  await scene.evaluate((element) => {
    const send = (
      type: string,
      touches: { clientX: number; clientY: number }[],
    ) => {
      const event = new Event(type, { bubbles: true, cancelable: true });
      Object.defineProperty(event, "touches", { value: touches });
      element.dispatchEvent(event);
    };
    send("touchstart", [{ clientX: 100, clientY: 150 }]);
    send("touchmove", [{ clientX: 145, clientY: 175 }]);
  });
  await expect(stateLabel(page)).toContainText("Rotating");
  await scene.evaluate((element) => {
    const event = new Event("touchend", { bubbles: true });
    Object.defineProperty(event, "touches", { value: [] });
    element.dispatchEvent(event);
  });
  await expect(stateLabel(page)).toContainText("Idle");
  await scene.evaluate((element) => {
    const send = (
      type: string,
      touches: { clientX: number; clientY: number }[],
    ) => {
      const event = new Event(type, { bubbles: true, cancelable: true });
      Object.defineProperty(event, "touches", { value: touches });
      element.dispatchEvent(event);
    };
    send("touchstart", [
      { clientX: 100, clientY: 150 },
      { clientX: 200, clientY: 150 },
    ]);
    send("touchmove", [
      { clientX: 75, clientY: 150 },
      { clientX: 225, clientY: 150 },
    ]);
  });
  await expect(stateLabel(page)).toContainText("115% view");
  await scene.evaluate((element) => {
    const event = new Event("touchend", { bubbles: true });
    Object.defineProperty(event, "touches", { value: [] });
    element.dispatchEvent(event);
  });
  await expect(stateLabel(page)).toContainText("Idle");
  await expect(
    page.getByRole("button", { name: "Turn camera off", exact: true }),
  ).toHaveCount(0);
});

test("desktop homepage defers WebGL until the visitor engages the Core", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    window.__spatialCoreProbes = 0;
    const native = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, contextType: string, ...args: unknown[]) {
      if (contextType === "webgl" || contextType === "webgl2") {
        window.__spatialCoreProbes += 1;
        return null;
      }
      return Reflect.apply(native, this, [contextType, ...args]);
    } as typeof HTMLCanvasElement.prototype.getContext;
  });
  await page.goto("/");
  const core = page.locator(".hero-object .core-visual");
  await expect(core.locator(".core-fallback")).toBeVisible();
  // Deliberately wait beyond the deferred initialization delay: elapsed time
  // alone must not start WebGL before visitor intent.
  await page.waitForTimeout(1600);
  expect(await page.evaluate(() => window.__spatialCoreProbes)).toBe(0);
  await core.hover();
  await expect.poll(() => page.evaluate(() => window.__spatialCoreProbes), { timeout: 6500 }).toBeGreaterThan(0);
});

test("mobile homepage preserves the vector Core after meaningful scroll", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => {
    window.__spatialCoreProbes = 0;
    const native = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, contextType: string, ...args: unknown[]) {
      if (contextType === "webgl" || contextType === "webgl2") {
        window.__spatialCoreProbes += 1;
        return null;
      }
      return Reflect.apply(native, this, [contextType, ...args]);
    } as typeof HTMLCanvasElement.prototype.getContext;
  });
  await page.goto("/");
  await expect(page.locator(".hero-object .core-fallback")).toBeVisible();
  await page.mouse.wheel(0, 100);
  await page.waitForTimeout(1600);
  expect(await page.evaluate(() => window.__spatialCoreProbes)).toBe(0);
  await expect(page.locator(".hero-object canvas")).toHaveCount(0);
});
