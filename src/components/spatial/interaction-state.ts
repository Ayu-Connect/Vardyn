export type InteractionMode =
  | "Idle"
  | "Hovering"
  | "Selecting"
  | "Grabbing"
  | "Rotating"
  | "Zooming"
  | "Transitioning"
  | "Calibrating"
  | "TrackingLost";
export type SpatialState = {
  mode: InteractionMode;
  selected: number;
  rotation: { x: number; y: number };
  zoom: number;
  focused: boolean;
};
export type SpatialAction =
  | { type: "navigate"; direction: number }
  | { type: "select"; index: number }
  | { type: "focus" }
  | { type: "rotate"; x: number; y: number }
  | { type: "zoom"; amount: number }
  | { type: "grab" }
  | { type: "release" }
  | { type: "reset" }
  | { type: "calibrate" }
  | { type: "tracking-lost" }
  | { type: "tracking-found" };
export const initialSpatialState: SpatialState = {
  mode: "Idle",
  selected: 0,
  rotation: { x: -0.1, y: -0.3 },
  zoom: 1,
  focused: false,
};
export function spatialReducer(
  state: SpatialState,
  action: SpatialAction,
): SpatialState {
  if (action.type === "reset") return { ...initialSpatialState };
  if (action.type === "calibrate") return { ...state, mode: "Calibrating" };
  if (action.type === "tracking-lost")
    return { ...state, mode: "TrackingLost" };
  if (action.type === "tracking-found" || action.type === "release")
    return { ...state, mode: "Idle" };
  switch (action.type) {
    case "navigate":
      return {
        ...state,
        mode: "Transitioning",
        selected: (((state.selected + action.direction) % 6) + 6) % 6,
        focused: true,
      };
    case "select":
      return {
        ...state,
        mode: "Selecting",
        selected: Math.max(0, Math.min(5, action.index)),
        focused: true,
      };
    case "focus":
      return { ...state, focused: !state.focused, mode: "Idle" };
    case "grab":
      return { ...state, mode: "Grabbing" };
    case "rotate":
      return {
        ...state,
        mode: "Rotating",
        rotation: {
          x: Math.max(-1.2, Math.min(1.2, state.rotation.x + action.x)),
          y: state.rotation.y + action.y,
        },
      };
    case "zoom":
      return {
        ...state,
        mode: "Zooming",
        zoom: Math.max(0.65, Math.min(1.7, state.zoom + action.amount)),
      };
  }
}
