import { describe, expect, it } from "vitest";
import { initialSpatialState, spatialReducer } from "./interaction-state";
describe("unified spatial interactions", () => {
  it("wraps navigation in both directions", () => {
    expect(
      spatialReducer(initialSpatialState, { type: "navigate", direction: -1 })
        .selected,
    ).toBe(5);
    expect(
      spatialReducer(
        { ...initialSpatialState, selected: 5 },
        { type: "navigate", direction: 1 },
      ).selected,
    ).toBe(0);
  });
  it("clamps zoom and vertical rotation", () => {
    expect(
      spatialReducer(initialSpatialState, { type: "zoom", amount: 100 }).zoom,
    ).toBe(1.7);
    expect(
      spatialReducer(initialSpatialState, { type: "zoom", amount: -100 }).zoom,
    ).toBe(0.65);
    expect(
      spatialReducer(initialSpatialState, { type: "rotate", x: 100, y: 0 })
        .rotation.x,
    ).toBe(1.2);
  });
  it("releases tracking loss into a stable state", () => {
    const lost = spatialReducer(initialSpatialState, { type: "tracking-lost" });
    expect(lost.mode).toBe("TrackingLost");
    expect(spatialReducer(lost, { type: "tracking-found" }).mode).toBe("Idle");
  });
  it("resets selection, focus and transforms", () => {
    expect(
      spatialReducer(
        { ...initialSpatialState, selected: 4, zoom: 1.5, focused: true },
        { type: "reset" },
      ),
    ).toEqual(initialSpatialState);
  });
});
