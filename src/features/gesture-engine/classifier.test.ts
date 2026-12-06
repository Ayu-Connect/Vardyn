import { describe, expect, it } from "vitest";
import {
  classifyHands,
  createGestureMemory,
  type Hand,
  type Landmark,
} from "./classifier";

function palm(offset = 0): Hand {
  const points: Landmark[] = Array.from({ length: 21 }, () => ({
    x: 0.5 + offset,
    y: 0.7,
  }));
  points[0] = { x: 0.5 + offset, y: 0.9 };
  points[5] = { x: 0.4 + offset, y: 0.65 };
  points[9] = { x: 0.5 + offset, y: 0.62 };
  points[17] = { x: 0.65 + offset, y: 0.68 };
  [8, 12, 16, 20].forEach((tip, i) => {
    points[tip] = { x: 0.35 + i * 0.1 + offset, y: 0.15 };
    points[tip - 2] = { x: 0.35 + i * 0.1 + offset, y: 0.5 };
  });
  points[4] = { x: 0.15 + offset, y: 0.5 };
  return { points, confidence: 0.99 };
}
function pinch(): Hand {
  const hand = palm();
  hand.points[4] = { ...hand.points[8], x: hand.points[8].x + 0.025 };
  return hand;
}
describe("gesture safety and classification", () => {
  it("requires confidence and exactly 21 finite landmarks", () => {
    expect(
      classifyHands([{ ...palm(), confidence: 0.3 }], 0, createGestureMemory())
        .tracking,
    ).toBe(false);
    expect(
      classifyHands([{ ...palm(), points: [] }], 0, createGestureMemory())
        .tracking,
    ).toBe(false);
    const hand = palm();
    hand.points[0].x = NaN;
    expect(classifyHands([hand], 0, createGestureMemory()).tracking).toBe(
      false,
    );
  });
  it("mirrors and smooths the pointer independently of handedness", () => {
    const memory = createGestureMemory();
    const first = classifyHands([palm()], 0, memory);
    const second = classifyHands([palm(0.1)], 70, memory);
    expect(first.pointer?.x).toBeCloseTo(0.65);
    expect(second.pointer?.x).toBeCloseTo(0.626);
    expect(second.open).toBe(true);
  });
  it("requires pinch dwell and emits a single selection until released", () => {
    const memory = createGestureMemory();
    expect(classifyHands([pinch()], 0, memory).select).toBe(false);
    expect(classifyHands([pinch()], 160, memory).select).toBe(true);
    expect(classifyHands([pinch()], 900, memory).select).toBe(false);
    classifyHands([palm()], 1000, memory);
    classifyHands([pinch()], 1100, memory);
    expect(classifyHands([pinch()], 1300, memory).select).toBe(true);
  });
  it("uses a distinct release threshold to avoid pinch flicker", () => {
    const memory = createGestureMemory();
    const hand = pinch();
    classifyHands([hand], 0, memory);
    classifyHands([hand], 160, memory);
    hand.points[4].x = hand.points[8].x + 0.09;
    expect(classifyHands([hand], 200, memory).pinch).toBe(true);
    hand.points[4].x = hand.points[8].x + 0.15;
    expect(classifyHands([hand], 250, memory).pinch).toBe(false);
  });
  it("resets pending gestures and displacement after tracking loss", () => {
    const memory = createGestureMemory();
    classifyHands([pinch()], 0, memory);
    expect(classifyHands([], 200, memory).tracking).toBe(false);
    expect(classifyHands([pinch()], 250, memory).select).toBe(false);
    expect(memory.palm).not.toBeNull();
  });
  it("detects a directed open palm swipe with time and cooldown", () => {
    const memory = createGestureMemory();
    classifyHands([palm()], 0, memory);
    expect(classifyHands([palm(0.25)], 220, memory).swipe).toBe(-1);
    expect(classifyHands([palm(-0.25)], 400, memory).swipe).toBe(0);
  });
  it("does not mistake a closed fist for a pinch", () => {
    const hand = palm();
    [8, 12, 16, 20].forEach((tip) => {
      hand.points[tip] = { x: 0.5, y: 0.8 };
    });
    hand.points[4] = { x: 0.51, y: 0.8 };
    const memory = createGestureMemory();
    classifyHands([hand], 0, memory);
    const result = classifyHands([hand], 200, memory);
    expect(result.grab).toBe(true);
    expect(result.select).toBe(false);
  });
  it("uses relative two-hand distance for bounded zoom", () => {
    const memory = createGestureMemory();
    classifyHands([palm(-0.2), palm(0.2)], 0, memory);
    const result = classifyHands([palm(-0.25), palm(0.25)], 100, memory);
    expect(result.zoom).toBe(-0.2);
  });
});
