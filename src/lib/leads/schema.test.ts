import { describe, expect, it } from "vitest";
import {
  emptyLead,
  leadSchema,
  recommendedCapabilities,
  restoreDraft,
  safeDraft,
  stepErrors,
} from "./schema";

export const validLead = {
  ...emptyLead,
  needs: ["manual"],
  systems: "Our team duplicates orders between spreadsheets and a CRM.",
  name: "Sample Person",
  email: "sample@example.com",
  company: "Sample Company",
  consent: true as const,
  startedAt: 100000,
};

describe("lead schema", () => {
  it("accepts bounded business context and normalizes email", () => {
    const result = leadSchema.parse({
      ...validLead,
      email: " Sample@Example.com ",
    });
    expect(result.email).toBe("sample@example.com");
  });
  it("rejects absent consent, spam field, invalid email and unknown properties", () => {
    for (const change of [
      { consent: false },
      { website: "spam" },
      { email: "invalid" },
      { tracking: "unwanted" },
    ])
      expect(leadSchema.safeParse({ ...validLead, ...change }).success).toBe(
        false,
      );
  });
  it("rejects unknown/duplicate needs and oversized challenges", () => {
    for (const change of [
      { needs: ["unknown"] },
      { needs: ["manual", "manual"] },
      { systems: "x".repeat(3001) },
    ])
      expect(leadSchema.safeParse({ ...validLead, ...change }).success).toBe(
        false,
      );
  });
  it("validates current step independently from future contact fields", () => {
    expect(stepErrors({ ...emptyLead, needs: ["product"] }, 0)).toEqual({});
    expect(stepErrors(emptyLead, 0)).toHaveProperty("needs");
    expect(stepErrors(emptyLead, 5)).toHaveProperty("email");
  });
  it("uses deterministic deduplicated capability rules", () => {
    expect(recommendedCapabilities(["manual", "tools"])).toEqual([
      "Artificial Intelligence",
      "Business Operations",
      "Digital Engineering",
    ]);
    expect(recommendedCapabilities([])).toEqual([]);
  });
  it("never retains contact, free text or consent in drafts", () => {
    const saved = safeDraft(validLead);
    expect(saved).not.toHaveProperty("name");
    expect(saved).not.toHaveProperty("email");
    expect(saved).not.toHaveProperty("company");
    expect(saved).not.toHaveProperty("systems");
    expect(saved).not.toHaveProperty("consent");
    expect(
      restoreDraft({ ...saved, email: "private@example.com" }),
    ).not.toHaveProperty("email");
    expect(restoreDraft({ needs: ["unknown"] })).toEqual({});
  });
});
