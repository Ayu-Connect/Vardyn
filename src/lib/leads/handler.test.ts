import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  clearLeadLimitsForTests,
  createLeadHandler,
  validateLeadEnvironment,
  type LeadEnvironment,
  type LeadGateway,
} from "./handler";
import { emptyLead } from "./schema";

const now = 100000;
const valid = {
  ...emptyLead,
  needs: ["manual"],
  systems: "Our team duplicates orders between spreadsheets and a CRM.",
  name: "Sample Person",
  email: "sample@example.com",
  company: "Sample Company",
  consent: true,
  startedAt: now - 5000,
};
const configured: LeadEnvironment = {
  NODE_ENV: "production",
  NEXT_PUBLIC_SITE_URL: "https://vardyn.example",
  SUPABASE_URL: "https://database.example",
  SUPABASE_SERVICE_ROLE_KEY: "server-only-example-service-key",
  LEAD_RATE_LIMIT_SECRET: "a".repeat(32),
};
function request(body: unknown = valid, headers: Record<string, string> = {}) {
  return new Request("https://vardyn.example/api/leads", {
    method: "POST",
    headers: {
      origin: "https://vardyn.example",
      "content-type": "application/json",
      ...headers,
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}
function setup(env: LeadEnvironment = configured) {
  const rateLimit = vi.fn<LeadGateway["rateLimit"]>(async () => ({
    error: null,
    data: true,
  }));
  const insert = vi.fn<LeadGateway["insert"]>(async () => ({ error: null }));
  const gateway = vi.fn(async () => ({ rateLimit, insert }));
  return {
    handler: createLeadHandler({ env, gateway, now: () => now }),
    rateLimit,
    insert,
    gateway,
  };
}

beforeEach(clearLeadLimitsForTests);
describe("secure lead submission", () => {
  it("rejects cross-origin and missing-origin requests", async () => {
    const { handler, gateway } = setup();
    expect(
      (await handler(request(valid, { origin: "https://attacker.example" })))
        .status,
    ).toBe(403);
    const noOrigin = request();
    noOrigin.headers.delete("origin");
    expect((await handler(noOrigin)).status).toBe(403);
    expect(gateway).not.toHaveBeenCalled();
  });
  it("rejects invalid JSON, content type, oversized body and invalid contact", async () => {
    const { handler, gateway } = setup();
    expect((await handler(request("{"))).status).toBe(400);
    expect(
      (await handler(request(valid, { "content-type": "text/plain" }))).status,
    ).toBe(415);
    expect((await handler(request("x".repeat(20001)))).status).toBe(413);
    expect(
      (await handler(request({ ...valid, email: "invalid" }))).status,
    ).toBe(400);
    expect(gateway).not.toHaveBeenCalled();
  });
  it("rejects too-fast, expired and honeypot submissions", async () => {
    const { handler } = setup();
    for (const change of [
      { startedAt: now - 100 },
      { startedAt: now - 86400001 },
      { website: "spam.example" },
    ])
      expect((await handler(request({ ...valid, ...change }))).status).toBe(
        400,
      );
  });
  it("fails honestly when credentials are unavailable", async () => {
    const { handler, gateway } = setup({
      NODE_ENV: "production",
      NEXT_PUBLIC_SITE_URL: "https://vardyn.example",
    });
    const response = await handler(request());
    expect(response.status).toBe(503);
    expect((await response.json()).error).toContain("not been sent or saved");
    expect(gateway).not.toHaveBeenCalled();
  });
  it("fails before reading personal data when the public production origin is missing", async () => {
    const { handler, gateway } = setup({
      ...configured,
      NEXT_PUBLIC_SITE_URL: undefined,
    });
    const internalRequest = new Request("http://localhost:3000/api/leads", {
      method: "POST",
      headers: {
        origin: "http://127.0.0.1:3000",
        "content-type": "application/json",
      },
      body: JSON.stringify(valid),
    });
    const response = await handler(internalRequest);
    expect(response.status).toBe(503);
    expect((await response.json()).error).toContain("not been sent or saved");
    expect(internalRequest.bodyUsed).toBe(false);
    expect(gateway).not.toHaveBeenCalled();
  });
  it("never accepts demo mode in production", async () => {
    const { handler } = setup({
      NODE_ENV: "production",
      LEAD_DEMO_MODE: "true",
      NEXT_PUBLIC_SITE_URL: "https://vardyn.example",
    });
    expect((await handler(request())).status).toBe(503);
  });
  it("explicitly distinguishes development demonstration from persistence", async () => {
    const { handler, gateway } = setup({
      NODE_ENV: "development",
      LEAD_DEMO_MODE: "true",
    });
    const response = await handler(request());
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({
      mode: "demo",
      persisted: false,
    });
    expect(gateway).not.toHaveBeenCalled();
  });
  it("confirms only after database insert and keeps PII out of the limiter", async () => {
    const { handler, insert, rateLimit } = setup();
    const response = await handler(request());
    expect(response.status).toBe(201);
    expect(await response.json()).toMatchObject({
      persisted: true,
      mode: "live",
    });
    expect(insert).toHaveBeenCalledOnce();
    expect(rateLimit.mock.calls[0][0]).toMatch(/^[0-9a-f]{64}$/);
    expect(rateLimit.mock.calls[0][0]).not.toContain(valid.email);
  });
  it("fails closed when the distributed limiter or database fails", async () => {
    const rateFailure = setup();
    rateFailure.rateLimit.mockResolvedValueOnce({
      error: new Error("provider PII must not escape"),
      data: true,
    });
    const response = await rateFailure.handler(request());
    expect(response.status).toBe(503);
    expect(await response.text()).not.toContain("provider PII");
    expect(rateFailure.insert).not.toHaveBeenCalled();
    const saveFailure = setup();
    saveFailure.insert.mockResolvedValueOnce({
      error: new Error("private provider error"),
    });
    expect((await saveFailure.handler(request())).status).toBe(503);
  });
  it("returns retry guidance when durable or local limits reject attempts", async () => {
    const distributed = setup();
    distributed.rateLimit.mockResolvedValueOnce({ error: null, data: false });
    const response = await distributed.handler(request());
    expect(response.status).toBe(429);
    expect(response.headers.get("retry-after")).toBe("900");
    clearLeadLimitsForTests();
    const local = setup({ NODE_ENV: "development", LEAD_DEMO_MODE: "true" });
    for (let index = 0; index < 5; index++)
      expect((await local.handler(request())).status).toBe(200);
    expect((await local.handler(request())).status).toBe(429);
  });
  it("validates server configuration rather than trusting populated strings", () => {
    expect(validateLeadEnvironment(configured)).toBeNull();
    expect(
      validateLeadEnvironment({
        ...configured,
        SUPABASE_URL: "http://database.example",
      }),
    ).not.toBeNull();
    expect(
      validateLeadEnvironment({
        ...configured,
        NEXT_PUBLIC_SITE_URL: "http://vardyn.example",
      }),
    ).not.toBeNull();
    expect(
      validateLeadEnvironment({
        ...configured,
        LEAD_RATE_LIMIT_SECRET: "short",
      }),
    ).not.toBeNull();
  });
});
