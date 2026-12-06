/** Pure, handedness-independent gesture classification. Distances are normalized
 * against palm width so camera distance does not directly change pinch thresholds. */
export type Landmark = { x: number; y: number; z?: number };
export type Hand = { points: Landmark[]; confidence: number };
export type GestureResult = {
  tracking: boolean;
  pointer: { x: number; y: number } | null;
  pinch: boolean;
  grab: boolean;
  open: boolean;
  swipe: -1 | 0 | 1;
  rotation: { x: number; y: number };
  zoom: number;
  select: boolean;
};
export type GestureMemory = {
  pinch: boolean;
  candidateAt: number | null;
  lastSelection: number;
  pointer: Landmark | null;
  palm: Landmark | null;
  swipeStart: { x: number; y: number; time: number } | null;
  lastSwipe: number;
  handDistance: number | null;
};
export const createGestureMemory = (): GestureMemory => ({
  pinch: false,
  candidateAt: null,
  lastSelection: -Infinity,
  pointer: null,
  palm: null,
  swipeStart: null,
  lastSwipe: -Infinity,
  handDistance: null,
});
export const distance = (a: Landmark, b: Landmark) =>
  Math.hypot(a.x - b.x, a.y - b.y);
const clamp = (v: number, low: number, high: number) =>
  Math.min(high, Math.max(low, v));
const empty = (): GestureResult => ({
  tracking: false,
  pointer: null,
  pinch: false,
  grab: false,
  open: false,
  swipe: 0,
  rotation: { x: 0, y: 0 },
  zoom: 0,
  select: false,
});

export function classifyHands(
  hands: Hand[],
  time: number,
  memory: GestureMemory,
  sensitivity = 1,
): GestureResult {
  const valid = hands.filter(
    (h) =>
      h.confidence >= 0.7 &&
      h.points.length === 21 &&
      h.points.every((p) => Number.isFinite(p.x) && Number.isFinite(p.y)),
  );
  if (!valid.length) {
    memory.pinch = false;
    memory.candidateAt = null;
    memory.pointer = null;
    memory.palm = null;
    memory.swipeStart = null;
    memory.handDistance = null;
    return empty();
  }
  const points = valid[0].points;
  const width = Math.max(distance(points[5], points[17]), 0.025);
  const extended = [8, 12, 16, 20].map(
    (tip) =>
      distance(points[tip], points[0]) >
      distance(points[tip - 2], points[0]) * 1.16,
  );
  const fist = extended.every((v) => !v);
  const ratio = distance(points[4], points[8]) / width;
  const activate = 0.28 * clamp(sensitivity, 0.6, 1.5);
  const pinched =
    !fist && (memory.pinch ? ratio < activate + 0.15 : ratio < activate);
  let select = false;
  if (pinched) {
    if (memory.candidateAt === null) memory.candidateAt = time;
    if (
      !memory.pinch &&
      time - memory.candidateAt >= 150 &&
      time - memory.lastSelection >= 650
    ) {
      select = true;
      memory.pinch = true;
      memory.lastSelection = time;
    }
  } else {
    memory.pinch = false;
    memory.candidateAt = null;
  }
  const open = extended.every(Boolean) && !pinched;
  const grab = fist;
  const raw = { x: 1 - points[8].x, y: points[8].y };
  const smooth = memory.pointer
    ? {
        x: memory.pointer.x + (raw.x - memory.pointer.x) * 0.24,
        y: memory.pointer.y + (raw.y - memory.pointer.y) * 0.24,
      }
    : raw;
  const palm = { x: points[9].x, y: points[9].y };
  const rotation =
    grab && memory.palm
      ? { x: (palm.y - memory.palm.y) * 5, y: (palm.x - memory.palm.x) * 5 }
      : { x: 0, y: 0 };
  let swipe: -1 | 0 | 1 = 0;
  if (open && time - memory.lastSwipe > 900) {
    const start = memory.swipeStart;
    if (!start || time - start.time > 700)
      memory.swipeStart = { ...palm, time };
    else if (
      time - start.time >= 140 &&
      Math.abs(palm.x - start.x) > 0.18 &&
      Math.abs(palm.y - start.y) < 0.12
    ) {
      swipe = palm.x > start.x ? -1 : 1;
      memory.lastSwipe = time;
      memory.swipeStart = null;
    }
  } else memory.swipeStart = null;
  let zoom = 0;
  if (valid.length >= 2 && !pinched && !grab) {
    const handDistance = distance(valid[0].points[9], valid[1].points[9]);
    if (memory.handDistance !== null)
      zoom = clamp((memory.handDistance - handDistance) * 5, -0.2, 0.2);
    memory.handDistance = handDistance;
  } else memory.handDistance = null;
  memory.pointer = smooth;
  memory.palm = palm;
  return {
    tracking: true,
    pointer: { x: clamp(smooth.x, 0, 1), y: clamp(smooth.y, 0, 1) },
    pinch: memory.pinch,
    grab,
    open,
    swipe,
    rotation,
    zoom,
    select,
  };
}
