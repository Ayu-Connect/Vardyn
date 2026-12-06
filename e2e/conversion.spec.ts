import { expect, test, type Page } from "@playwright/test";

const draftKey = "vardyn-discovery-selections-v1";
const challenge =
  "Our sales team re-enters spreadsheet orders into three disconnected tools.";
const contact = {
  name: "Browser Test Person",
  email: "browser-test@example.invalid",
  company: "Browser Test Company",
};

function discovery(page: Page) {
  return page.getByRole("region", { name: "Business discovery consultation" });
}
function next(page: Page) {
  return discovery(page)
    .getByRole("button", { name: "Continue", exact: true })
    .click();
}

async function openForm(page: Page, needs = "manual") {
  await page.goto(`/contact${needs ? `?needs=${needs}` : ""}`);
  await expect(
    discovery(page).getByRole("heading", {
      name: "What would you like to change?",
    }),
  ).toBeVisible();
  if (needs.includes("manual"))
    await expect(
      discovery(page).getByRole("checkbox", {
        name: "Our operations are too manual.",
      }),
    ).toBeChecked();
}

async function fillToContact(page: Page) {
  await next(page);
  await discovery(page)
    .getByLabel("Industry", { exact: true })
    .selectOption("B2B Services");
  await discovery(page)
    .getByLabel("Business size", { exact: true })
    .selectOption("11–50 people");
  await next(page);
  await discovery(page)
    .getByLabel("Existing systems and challenges", { exact: true })
    .fill(challenge);
  await next(page);
  await discovery(page)
    .getByLabel("Project stage", { exact: true })
    .selectOption("Defining requirements");
  await next(page);
  await discovery(page)
    .getByLabel("Estimated budget", { exact: true })
    .selectOption("USD 15,000–50,000");
  await discovery(page)
    .getByLabel("Preferred timeline", { exact: true })
    .selectOption("1–3 months");
  await next(page);
}

async function fillToReview(page: Page) {
  await fillToContact(page);
  await discovery(page)
    .getByLabel("Your name", { exact: true })
    .fill(contact.name);
  await discovery(page)
    .getByLabel("Email address", { exact: true })
    .fill(contact.email);
  await discovery(page)
    .getByLabel("Company / organization", { exact: true })
    .fill(contact.company);
  await next(page);
  await expect(
    discovery(page).getByRole("heading", {
      name: "Your next chapter starts here.",
    }),
  ).toBeVisible();
}

test("needs validation keeps the first step accessible and focuses the invalid control", async ({
  page,
}) => {
  await openForm(page, "");
  await next(page);
  await expect(
    discovery(page).getByText("Select at least one business need.", {
      exact: true,
    }),
  ).toBeVisible();
  await expect(discovery(page).getByRole("checkbox").first()).toBeFocused();
  await expect(
    discovery(page).getByRole("heading", {
      name: "What would you like to change?",
    }),
  ).toBeVisible();
});

test("URL prefill selects multiple needs, ignores unknown IDs and shows relevant capabilities", async ({
  page,
}) => {
  await openForm(page, "manual,accounting,unknown,manual");
  await expect(
    discovery(page).getByRole("checkbox", {
      name: "Our accounting consumes too much time.",
    }),
  ).toBeChecked();
  await expect(
    discovery(page).locator(".discovery-recommendations"),
  ).toContainText("Aegis AI");
  await expect(
    discovery(page).locator(".discovery-recommendations"),
  ).toContainText("Business Operations");
  await expect(
    discovery(page).getByRole("checkbox", { checked: true }),
  ).toHaveCount(2);
  await next(page);
  await expect(
    discovery(page).getByRole("heading", {
      name: "A little context goes a long way.",
    }),
  ).toBeFocused();
});

test("systems and contact fields validate before moving forward", async ({
  page,
}) => {
  await openForm(page);
  await next(page);
  await next(page);
  await next(page);
  await expect(
    discovery(page).getByText("Existing systems and challenges is required.", {
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    discovery(page).getByLabel("Existing systems and challenges", {
      exact: true,
    }),
  ).toBeFocused();
  await discovery(page)
    .getByLabel("Existing systems and challenges", { exact: true })
    .fill(challenge);
  await next(page);
  await next(page);
  await next(page);
  await discovery(page)
    .getByLabel("Your name", { exact: true })
    .fill(contact.name);
  await discovery(page)
    .getByLabel("Email address", { exact: true })
    .fill("invalid-address");
  await discovery(page)
    .getByLabel("Company / organization", { exact: true })
    .fill(contact.company);
  await next(page);
  await expect(
    discovery(page).getByText("Enter a valid email address.", { exact: true }),
  ).toBeVisible();
  await expect(
    discovery(page).getByLabel("Email address", { exact: true }),
  ).toBeFocused();
});

test("all seven steps preserve edits, offer back navigation and require consent before sending", async ({
  page,
}) => {
  let submissions = 0;
  await page.route("**/api/leads", async (route) => {
    submissions += 1;
    await route.fulfill({
      status: 503,
      contentType: "application/json",
      body: JSON.stringify({
        error:
          "Consultation delivery is not configured. Your details have not been sent or saved.",
      }),
    });
  });
  await openForm(page);
  await fillToReview(page);
  await expect(discovery(page).locator(".discovery-review")).toContainText(
    challenge,
  );
  await expect(discovery(page).locator(".discovery-review")).toContainText(
    "B2B Services",
  );
  await expect(discovery(page).locator(".discovery-review")).toContainText(
    "USD 15,000–50,000",
  );
  await expect(discovery(page).locator(".discovery-review")).toContainText(
    contact.email,
  );
  await discovery(page)
    .getByRole("button", { name: "Back", exact: true })
    .click();
  await expect(
    discovery(page).getByLabel("Email address", { exact: true }),
  ).toHaveValue(contact.email);
  await next(page);
  await discovery(page)
    .getByRole("button", { name: "Send consultation request", exact: true })
    .click();
  await expect(
    discovery(page).getByText(
      "Consent is required before sending your details.",
      { exact: true },
    ),
  ).toBeVisible();
  expect(submissions).toBe(0);
  await discovery(page)
    .getByRole("checkbox", { name: /I agree that Vardyn Labs may process/ })
    .check();
  await discovery(page)
    .getByRole("button", { name: "Send consultation request", exact: true })
    .click();
  await expect(discovery(page).getByRole("alert")).toContainText(
    "not been sent or saved",
  );
  await expect(
    discovery(page).getByRole("button", {
      name: "Send consultation request",
      exact: true,
    }),
  ).toBeEnabled();
  expect(submissions).toBe(1);
  await expect(
    discovery(page).getByRole("heading", {
      name: "Your consultation request has been received.",
    }),
  ).toHaveCount(0);
});

test("draft storage contains business selections only and clears on request", async ({
  page,
}) => {
  await openForm(page);
  await fillToReview(page);
  await discovery(page)
    .getByRole("checkbox", { name: /I agree that Vardyn Labs may process/ })
    .check();
  const saved = await page.evaluate(
    (key) => sessionStorage.getItem(key),
    draftKey,
  );
  expect(saved).not.toBeNull();
  const selected = JSON.parse(saved!);
  expect(Object.keys(selected).sort()).toEqual([
    "budget",
    "industry",
    "needs",
    "size",
    "stage",
    "timeline",
  ]);
  expect(saved).not.toContain(contact.name);
  expect(saved).not.toContain(contact.email);
  expect(saved).not.toContain(contact.company);
  expect(saved).not.toContain(challenge);
  expect(selected).not.toHaveProperty("consent");
  await page.goto("/contact");
  await expect(
    discovery(page).getByRole("checkbox", {
      name: "Our operations are too manual.",
    }),
  ).toBeChecked();
  await next(page);
  await expect(
    discovery(page).getByLabel("Industry", { exact: true }),
  ).toHaveValue("B2B Services");
  await next(page);
  await expect(
    discovery(page).getByLabel("Existing systems and challenges", {
      exact: true,
    }),
  ).toHaveValue("");
  await discovery(page)
    .getByRole("button", { name: "Clear draft", exact: true })
    .click();
  await expect(
    discovery(page).getByRole("checkbox", { checked: true }),
  ).toHaveCount(0);
  expect(
    await page.evaluate((key) => sessionStorage.getItem(key), draftKey),
  ).toBeNull();
});

test("a backend network failure is visible and never presented as a received request", async ({
  page,
}) => {
  await page.route("**/api/leads", (route) => route.abort("failed"));
  await openForm(page);
  await fillToReview(page);
  await discovery(page)
    .getByRole("checkbox", { name: /I agree that Vardyn Labs may process/ })
    .check();
  await discovery(page)
    .getByRole("button", { name: "Send consultation request", exact: true })
    .click();
  await expect(discovery(page).getByRole("alert")).toContainText(
    "Delivery could not be confirmed",
  );
  await expect(
    discovery(page).getByRole("button", {
      name: "Send consultation request",
      exact: true,
    }),
  ).toBeEnabled();
  await expect(
    discovery(page).getByRole("heading", {
      name: "Your consultation request has been received.",
    }),
  ).toHaveCount(0);
});

test("a mocked persisted 201 response shows its reference, prevents repeat send and clears the draft", async ({
  page,
}) => {
  const reference = "00000000-0000-4000-8000-000000000001";
  let submissions = 0;
  // This response is mocked locally. No request reaches Supabase or any external service.
  await page.route("**/api/leads", async (route) => {
    submissions += 1;
    await route.fulfill({
      status: 201,
      contentType: "application/json",
      body: JSON.stringify({
        mode: "live",
        persisted: true,
        reference,
        message: "Your consultation request has been received.",
      }),
    });
  });
  await openForm(page);
  await fillToReview(page);
  expect(
    await page.evaluate((key) => sessionStorage.getItem(key), draftKey),
  ).not.toBeNull();
  await discovery(page)
    .getByRole("checkbox", { name: /I agree that Vardyn Labs may process/ })
    .check();
  await discovery(page)
    .getByRole("button", { name: "Send consultation request", exact: true })
    .click();
  await expect(
    discovery(page).getByRole("heading", {
      name: "Your consultation request has been received.",
    }),
  ).toBeVisible();
  await expect(discovery(page).locator(".discovery-reference")).toContainText(
    reference,
  );
  await expect(
    discovery(page).getByRole("button", {
      name: "Send consultation request",
      exact: true,
    }),
  ).toHaveCount(0);
  await expect(
    discovery(page).getByRole("button", {
      name: "Start a new discovery",
      exact: true,
    }),
  ).toBeVisible();
  expect(
    await page.evaluate((key) => sessionStorage.getItem(key), draftKey),
  ).toBeNull();
  expect(submissions).toBe(1);
});

test("unconfigured production endpoint returns a safe 503 without pretending to save", async ({
  request,
  baseURL,
}) => {
  const response = await request.post("/api/leads", {
    headers: { origin: new URL(baseURL!).origin },
    data: {
      needs: ["manual"],
      industry: "B2B Services",
      size: "11–50 people",
      systems: challenge,
      stage: "Defining requirements",
      budget: "Still defining",
      timeline: "Exploring / flexible",
      ...contact,
      consent: true,
      website: "",
      startedAt: Date.now() - 5000,
    },
  });
  expect(response.status()).toBe(503);
  const body = await response.json();
  expect(body.error).toContain("not been sent or saved");
  expect(body).not.toHaveProperty("reference");
  expect(body).not.toHaveProperty("persisted", true);
  expect(JSON.stringify(body)).not.toContain(contact.email);
});
