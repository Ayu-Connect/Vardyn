import { describe, expect, it } from "vitest";
import {
  advanceInvoice,
  businessCapabilities,
  initialSimulation,
  recommendCapabilities,
  simulate,
} from "./model";

describe("business discovery rules", () => {
  it("deduplicates overlapping recommendations in a stable order", () => {
    expect(recommendCapabilities(["manual", "tools"])).toEqual([
      "engineering",
      "intelligence",
      "operations",
    ]);
  });
  it("ignores unknown needs and recommends every capability for transformation", () => {
    expect(recommendCapabilities(["unknown"])).toEqual([]);
    expect(recommendCapabilities(["transformation"])).toEqual(
      businessCapabilities.map((capability) => capability.id),
    );
  });
});

describe("illustrative transformation model", () => {
  it("retains a transparent manual baseline", () => {
    expect(simulate(initialSimulation)).toEqual({
      workload: 100,
      visibility: 20,
      response: 24,
      integration: 10,
      readiness: 15,
    });
  });
  it("applies independent fixed weights and bounds every index", () => {
    expect(simulate({ ...initialSimulation, automation: true }).workload).toBe(
      80,
    );
    for (let bits = 0; bits < 64; bits++) {
      const state = { ...initialSimulation };
      (Object.keys(state) as (keyof typeof state)[]).forEach((key, i) => {
        state[key] = Boolean(bits & (1 << i));
      });
      const metrics = simulate(state);
      expect(metrics.workload).toBeGreaterThanOrEqual(0);
      expect(metrics.visibility).toBeLessThanOrEqual(100);
      expect(metrics.response).toBeGreaterThan(0);
      expect(metrics.integration).toBeLessThanOrEqual(100);
      expect(metrics.readiness).toBeLessThanOrEqual(100);
    }
  });
});

describe("human-reviewed invoice demonstration", () => {
  it("cannot record a transaction before explicit approval", () => {
    expect(advanceInvoice(4, false)).toBe(4);
    expect(advanceInvoice(4, true)).toBe(5);
    expect(advanceInvoice(5, true)).toBe(5);
  });
});
