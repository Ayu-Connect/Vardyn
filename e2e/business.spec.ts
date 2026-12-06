import { expect, test } from "@playwright/test";

test.describe("business discovery and connected systems", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("multi-select needs produce connected recommendations and a personalized consultation link", async ({
    page,
  }) => {
    const discovery = page.getByRole("region", { name: /Complex challenges/ });
    await discovery
      .getByRole("checkbox", { name: /Our operations are too manual/ })
      .check();
    await discovery
      .getByRole("checkbox", { name: /Our accounting consumes too much time/ })
      .check();
    await expect(
      discovery.getByRole("link", { name: /Artificial Intelligence/ }),
    ).toBeVisible();
    await expect(
      discovery.getByRole("link", { name: /Business Operations/ }),
    ).toBeVisible();
    await expect(
      discovery.getByRole("link", { name: /Aegis AI/ }),
    ).toBeVisible();
    await expect(
      discovery.getByRole("link", { name: "Discuss these challenges" }),
    ).toHaveAttribute("href", "/contact?needs=manual%2Caccounting");
    await discovery
      .getByRole("checkbox", { name: /Our accounting consumes too much time/ })
      .uncheck();
    await expect(discovery.getByRole("link", { name: /Aegis AI/ })).toHaveCount(
      0,
    );
    await expect(
      discovery.getByRole("link", { name: "Discuss this challenge" }),
    ).toHaveAttribute("href", "/contact?needs=manual");
  });

  test("simulator changes illustrative metrics and can return to its documented baseline", async ({
    page,
  }) => {
    const simulator = page.getByRole("region", {
      name: /The Transformation Simulator/,
    });
    const workload = simulator
      .locator(".bd-metric")
      .filter({ hasText: "Operational workload" })
      .locator("strong");
    const response = simulator
      .locator(".bd-metric")
      .filter({ hasText: "Response time" })
      .locator("strong");
    await expect(workload).toHaveText("100/100");
    await simulator
      .getByRole("switch", { name: /Automated operations/ })
      .check();
    await expect(workload).toHaveText("80/100");
    await expect(response).toHaveText("19hrs");
    await simulator.getByRole("switch", { name: /Integrated systems/ }).check();
    await expect(workload).toHaveText("68/100");
    await simulator
      .getByText("Read the simulation assumptions", { exact: true })
      .click();
    await expect(
      simulator.getByText(/fixed-weight educational model/),
    ).toBeVisible();
    await simulator
      .getByRole("button", { name: "Reset to manual baseline" })
      .click();
    await expect(workload).toHaveText("100/100");
    await expect(response).toHaveText("24hrs");
    await expect(
      simulator.getByRole("switch", { name: /Automated operations/ }),
    ).not.toBeChecked();
  });

  test("architecture selection explains a defined source and destination", async ({
    page,
  }) => {
    const architecture = page.getByRole("region", {
      name: /Connected technology is transformative/,
    });
    const crm = architecture.getByRole("button", { name: /^CRM/ });
    await crm.click();
    await expect(crm).toHaveAttribute("aria-pressed", "true");
    await expect(
      architecture.getByRole("heading", { name: "Assigned opportunity" }),
    ).toBeVisible();
    await expect(
      architecture.getByText(/A shared customer record gives sales an owner/),
    ).toBeVisible();
    await architecture.getByRole("button", { name: /^Accounting/ }).click();
    await expect(
      architecture.getByRole("heading", { name: "Reviewed transaction" }),
    ).toBeVisible();
  });
});

test.describe("original business concept demonstrations", () => {
  test("CRM advances through meaningful handoffs and resets", async ({
    page,
  }) => {
    await page.goto("/work#crm");
    const concepts = page.getByRole("region", { name: "Ideas into impact." });
    for (let i = 0; i < 3; i++)
      await concepts
        .getByRole("button", { name: "Advance sample opportunity" })
        .click();
    await expect(
      concepts.getByText(
        "A sample proposal task has been created. No message was sent.",
      ),
    ).toBeVisible();
    await concepts
      .getByRole("button", { name: "Reset sample opportunity" })
      .click();
    await expect(
      concepts.getByText("An enquiry is waiting for a qualification review."),
    ).toBeVisible();
  });

  test("workflow pauses for an explicit human approval", async ({ page }) => {
    await page.goto("/work#workflow");
    const concepts = page.getByRole("region", { name: "Ideas into impact." });
    await expect(
      concepts.getByRole("button", {
        name: "Business Automation Engine",
        exact: true,
      }),
    ).toHaveAttribute("aria-pressed", "true");
    for (let i = 0; i < 3; i++)
      await concepts.getByRole("button", { name: "Run next step" }).click();
    await expect(concepts.getByText(/Automation pauses here/)).toBeVisible();
    await concepts.getByRole("button", { name: "Approve sample plan" }).click();
    await expect(
      concepts.getByText(/No external workspace was created/),
    ).toBeVisible();
  });

  test("operational exceptions and illustrative platform distribution are interactive", async ({
    page,
  }) => {
    await page.goto("/work#operations");
    const concepts = page.getByRole("region", { name: "Ideas into impact." });
    await expect(
      concepts.getByRole("button", {
        name: "Enterprise Operations Dashboard",
        exact: true,
      }),
    ).toHaveAttribute("aria-pressed", "true");
    await concepts
      .getByRole("button", { name: "Acknowledge sample exception" })
      .click();
    await expect(concepts.locator(".bd-dashboard-count strong")).toHaveText(
      "0",
    );
    await concepts
      .getByRole("button", { name: "Scalable Digital Platform", exact: true })
      .click();
    const workers = concepts.getByRole("slider", {
      name: /Application workers/,
    });
    await workers.focus();
    await workers.press("End");
    await expect(workers).toHaveValue("4");
    await expect(concepts.locator(".bd-worker-diagram>div")).toHaveCount(4);
    await expect(concepts.locator(".bd-worker-diagram strong")).toHaveText([
      "30",
      "30",
      "30",
      "30",
    ]);
  });
});

test.describe("Aegis financial demonstration", () => {
  test("financial views disclose sample data and expose reconciliation exceptions", async ({
    page,
  }) => {
    await page.goto("/aegis-ai");
    const aegis = page.getByRole("region", {
      name: /Clarity in every transaction/,
    });
    await expect(
      aegis.getByText("Illustrative demo data.", { exact: true }),
    ).toBeVisible();
    await aegis.getByRole("button", { name: "Expenses", exact: true }).click();
    await expect(
      aegis.getByRole("heading", { name: "Every expense has context." }),
    ).toBeVisible();
    await aegis
      .getByRole("button", { name: "Reconciliation", exact: true })
      .click();
    await expect(aegis.getByText("7 / 8", { exact: true })).toBeVisible();
    await expect(
      aegis.getByText("Review duplicate", { exact: true }),
    ).toBeVisible();
    await aegis.getByRole("button", { name: "Overview", exact: true }).click();
    await aegis.getByText("View chart data", { exact: true }).click();
    await expect(
      aegis.getByRole("table", {
        name: "Fictional monthly financial figures in USD",
      }),
    ).toBeVisible();
  });

  test("duplicate invoice requires human review before a simulated recording", async ({
    page,
  }) => {
    await page.goto("/aegis-ai");
    const aegis = page.getByRole("region", {
      name: /Clarity in every transaction/,
    });
    await aegis
      .getByRole("button", { name: "Invoice workflow", exact: true })
      .click();
    for (let i = 0; i < 3; i++)
      await aegis
        .getByRole("button", { name: "Process next sample step" })
        .click();
    await expect(
      aegis.getByText(
        "Review flag: invoice reference already exists in the fictional ledger.",
        { exact: true },
      ),
    ).toBeVisible();
    await aegis
      .getByRole("button", { name: "Process next sample step" })
      .click();
    const record = aegis.getByRole("button", {
      name: "Record reviewed sample",
    });
    await expect(record).toBeDisabled();
    await aegis
      .getByRole("checkbox", { name: /I have reviewed the sample fields/ })
      .check();
    await expect(record).toBeEnabled();
    await record.click();
    await expect(
      aegis.getByText(
        "Recorded in this demonstration only. No accounting system was updated.",
        { exact: true },
      ),
    ).toBeVisible();
    await aegis
      .getByRole("button", { name: "Reset invoice demonstration" })
      .click();
    await expect(
      aegis.getByText("Current stage: Invoice received.", { exact: true }),
    ).toBeVisible();
  });
});
