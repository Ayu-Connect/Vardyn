"use client";

import Link from "next/link";
import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import { CoreVisual } from "./core-visual";
import { GestureControls } from "./gesture-controls";
import {
  initialSpatialState,
  spatialReducer,
  type SpatialAction,
} from "./interaction-state";
import type { GestureResult } from "@/features/gesture-engine/classifier";
import { capabilities } from "@/content/site";
import "./spatial.css";

const environmentNotes = [
  {
    verb: "Build",
    title: "Digital Engineering",
    path: "/capabilities/engineering",
    text: "Digital products engineered around real business challenges.",
    systems: ["Applications", "APIs", "Digital platforms"],
    detail:
      "Applications connect customer experiences with the operational systems behind them. Explore products, SaaS, ERP and system integrations.",
  },
  {
    verb: "Automate",
    title: "Artificial Intelligence",
    path: "/capabilities/intelligence",
    text: "Intelligence embedded into the way businesses operate.",
    systems: ["AI agents", "Knowledge systems", "Workflow automation"],
    detail:
      "Connect knowledge and repeatable workflows with AI assistance, explicit human checkpoints and observable system behavior.",
  },
  {
    verb: "Grow",
    title: "Growth & Acquisition",
    path: "/capabilities/growth",
    text: "Engineering connections with your next customers.",
    systems: ["Acquisition", "Qualification", "Sales intelligence"],
    detail:
      "Acquisition flows into qualification and CRM handoffs. Connected context helps teams follow up thoughtfully; outcomes depend on market and execution.",
  },
  {
    verb: "Connect",
    title: "Business Operations",
    path: "/capabilities/operations",
    text: "From fragmented processes to connected operations.",
    systems: ["CRM", "Workflows", "Reporting"],
    detail:
      "Bring customer, operational and reporting data into shared processes. Give teams a reliable view of work and responsibility.",
  },
  {
    verb: "Scale",
    title: "Cloud & Scalability",
    path: "/capabilities/scale",
    text: "Infrastructure engineered for the next stage of growth.",
    systems: ["Infrastructure", "Delivery pipelines", "Monitoring"],
    detail:
      "Infrastructure supports each connected system. Delivery pipelines, monitoring and performance engineering help teams operate and evolve it.",
  },
  {
    verb: "Manage",
    title: "Aegis AI",
    path: "/aegis-ai",
    text: "Clarity in every transaction.",
    systems: ["Bookkeeping", "Reconciliation", "Human review"],
    detail:
      "AI-enabled financial operations bring transactions and reporting together with human oversight. Aegis AI is a Vardyn Labs brand.",
  },
];
const environments = capabilities.map((capability, index) => ({
  ...environmentNotes[index],
  verb: capability.verb,
  title: capability.title,
  path: capability.path,
  text: capability.description,
}));

export function SpatialExperience() {
  const [state, dispatch] = useReducer(spatialReducer, initialSpatialState);
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);
  const [scenePointer, setScenePointer] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const [cameraStatus, setCameraStatus] = useState("off");
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const touchDistance = useRef<number | null>(null);
  const capabilityRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const gestureTarget = useRef<number | null>(null);
  const selected = environments[state.selected];
  const act = useCallback((action: SpatialAction) => dispatch(action), []);
  useEffect(() => {
    if (
      state.mode === "Selecting" ||
      state.mode === "Transitioning" ||
      state.mode === "Zooming"
    ) {
      const timer = window.setTimeout(() => dispatch({ type: "release" }), 220);
      return () => window.clearTimeout(timer);
    }
  }, [state.mode]);
  const handleGesture = useCallback((gesture: GestureResult) => {
    if (!gesture.tracking) {
      setPointer(null);
      setScenePointer(null);
      gestureTarget.current = null;
      dispatch({ type: "tracking-lost" });
      return;
    }
    setPointer(gesture.pointer);
    if (gesture.pointer && root.current) {
      const bounds = root.current.getBoundingClientRect();
      const px = bounds.left + gesture.pointer.x * bounds.width;
      const py = bounds.top + gesture.pointer.y * bounds.height;
      const sceneBounds = stage.current?.getBoundingClientRect();
      const inScene =
        sceneBounds &&
        px >= sceneBounds.left &&
        px <= sceneBounds.right &&
        py >= sceneBounds.top &&
        py <= sceneBounds.bottom;
      if (inScene && sceneBounds)
        setScenePointer({
          x: (px - sceneBounds.left) / sceneBounds.width,
          y: (py - sceneBounds.top) / sceneBounds.height,
        });
      else {
        setScenePointer(null);
        gestureTarget.current = null;
      }
      capabilityRefs.current.forEach((element, index) => {
        if (!element) return;
        const rect = element.getBoundingClientRect();
        if (
          px >= rect.left - 8 &&
          px <= rect.right + 8 &&
          py >= rect.top - 8 &&
          py <= rect.bottom + 8
        )
          gestureTarget.current = index;
      });
    }
    if (gesture.swipe) dispatch({ type: "navigate", direction: gesture.swipe });
    else if (gesture.select && gestureTarget.current !== null)
      dispatch({ type: "select", index: gestureTarget.current });
    else if (Math.abs(gesture.zoom) > 0.002)
      dispatch({ type: "zoom", amount: -gesture.zoom });
    else if (gesture.grab) {
      dispatch({ type: "grab" });
      dispatch({
        type: "rotate",
        x: gesture.rotation.x,
        y: gesture.rotation.y,
      });
    } else dispatch({ type: "tracking-found" });
  }, []);

  return (
    <div ref={root} className="spatial-experience">
      <div className="spatial-toolbar">
        <span className="spatial-kicker">
          VARDYN SPATIAL LAB / INTERACTIVE R&D
        </span>
        <Link href="/capabilities" className="spatial-exit">
          Exit experience
        </Link>
      </div>
      <div className="spatial-workspace">
        <div
          className="spatial-stage"
          ref={stage}
          tabIndex={0}
          role="group"
          aria-label="Spatial explorer. Arrow keys navigate, W A S D rotate, plus and minus zoom, R resets, Escape releases. Capability buttons provide an equivalent alternative."
          onKeyDown={(event) => {
            const key = event.key.toLowerCase();
            const action: SpatialAction | undefined =
              key === "arrowright" || key === "arrowdown"
                ? { type: "navigate", direction: 1 }
                : key === "arrowleft" || key === "arrowup"
                  ? { type: "navigate", direction: -1 }
                  : key === "+" || key === "="
                    ? { type: "zoom", amount: 0.1 }
                    : key === "-"
                      ? { type: "zoom", amount: -0.1 }
                      : key === "r"
                        ? { type: "reset" }
                        : key === "escape"
                          ? { type: "release" }
                          : key === "enter"
                            ? { type: "focus" }
                            : ["w", "a", "s", "d"].includes(key)
                              ? {
                                  type: "rotate",
                                  x:
                                    key === "w"
                                      ? -0.12
                                      : key === "s"
                                        ? 0.12
                                        : 0,
                                  y:
                                    key === "a"
                                      ? -0.12
                                      : key === "d"
                                        ? 0.12
                                        : 0,
                                }
                              : undefined;
            if (action) {
              event.preventDefault();
              act(action);
            }
          }}
          onKeyUp={(event) => {
            if (["w", "a", "s", "d"].includes(event.key.toLowerCase()))
              act({ type: "release" });
          }}
          onPointerDown={(event) => {
            if (event.pointerType === "touch") return;
            drag.current = { x: event.clientX, y: event.clientY };
            act({ type: "grab" });
          }}
          onPointerMove={(event) => {
            if (event.pointerType === "touch" || !drag.current) return;
            const old = drag.current;
            act({
              type: "rotate",
              x: (event.clientY - old.y) * 0.005,
              y: (event.clientX - old.x) * 0.005,
            });
            drag.current = { x: event.clientX, y: event.clientY };
          }}
          onPointerUp={() => {
            drag.current = null;
            act({ type: "release" });
          }}
          onPointerCancel={() => {
            drag.current = null;
            act({ type: "release" });
          }}
          onPointerLeave={() => {
            drag.current = null;
            act({ type: "release" });
          }}
          onTouchStart={(event) => {
            if (event.touches.length === 2)
              touchDistance.current = Math.hypot(
                event.touches[0].clientX - event.touches[1].clientX,
                event.touches[0].clientY - event.touches[1].clientY,
              );
            else if (event.touches.length === 1)
              drag.current = {
                x: event.touches[0].clientX,
                y: event.touches[0].clientY,
              };
          }}
          onTouchMove={(event) => {
            if (event.touches.length === 2 && touchDistance.current !== null) {
              const next = Math.hypot(
                event.touches[0].clientX - event.touches[1].clientX,
                event.touches[0].clientY - event.touches[1].clientY,
              );
              act({
                type: "zoom",
                amount: (next - touchDistance.current) * 0.003,
              });
              touchDistance.current = next;
            } else if (event.touches.length === 1 && drag.current) {
              const next = event.touches[0];
              act({
                type: "rotate",
                x: (next.clientY - drag.current.y) * 0.005,
                y: (next.clientX - drag.current.x) * 0.005,
              });
              drag.current = { x: next.clientX, y: next.clientY };
            }
          }}
          onTouchEnd={() => {
            drag.current = null;
            touchDistance.current = null;
            act({ type: "release" });
          }}
        >
          <CoreVisual
            interactive
            state={state}
            onSelect={(index) => act({ type: "select", index })}
            gesturePointer={scenePointer}
            onNodeHover={(index) => {
              gestureTarget.current = index;
            }}
          />
          <div className="spatial-stage-label">
            <span>CONNECTED CAPABILITY ENVIRONMENT</span>
            <span>
              {state.mode} · {Math.round(state.zoom * 100)}% view
            </span>
          </div>
        </div>
        <aside
          className={`spatial-context${state.selected === 5 ? " spatial-context-aegis" : ""}`}
          aria-live="polite"
          aria-atomic="true"
        >
          <span className="spatial-kicker">
            {selected.verb.toUpperCase()} / CAPABILITY FOCUS
          </span>
          <h2>{selected.title}</h2>
          <p className="spatial-context-lead">{selected.text}</p>
          <p>{selected.detail}</p>
          <ul>
            {selected.systems.map((system) => (
              <li key={system}>{system}</li>
            ))}
          </ul>
          <Link className="spatial-button" href={selected.path}>
            Explore {selected.verb.toLowerCase()}
          </Link>
        </aside>
      </div>
      <div className="spatial-capabilities" aria-label="Choose a capability">
        {environments.map((environment, index) => (
          <button
            type="button"
            key={environment.verb}
            ref={(element) => {
              capabilityRefs.current[index] = element;
            }}
            onClick={() => act({ type: "select", index })}
            aria-pressed={state.selected === index}
          >
            <span
              className={`capability-glyph glyph-${index}`}
              aria-hidden="true"
            />
            <span>{environment.verb}</span>
          </button>
        ))}
      </div>
      <div className="spatial-controls">
        <button
          type="button"
          onClick={() => act({ type: "navigate", direction: -1 })}
        >
          Previous
        </button>
        <button
          type="button"
          onClick={() => act({ type: "navigate", direction: 1 })}
        >
          Next
        </button>
        <button
          type="button"
          onClick={() => act({ type: "rotate", x: 0, y: -0.3 })}
        >
          Rotate left
        </button>
        <button
          type="button"
          onClick={() => act({ type: "rotate", x: 0, y: 0.3 })}
        >
          Rotate right
        </button>
        <button
          type="button"
          onClick={() => act({ type: "zoom", amount: 0.1 })}
        >
          Zoom in
        </button>
        <button
          type="button"
          onClick={() => act({ type: "zoom", amount: -0.1 })}
        >
          Zoom out
        </button>
        <button type="button" onClick={() => act({ type: "focus" })}>
          {state.focused ? "Overview" : "Focus"}
        </button>
        <button type="button" onClick={() => act({ type: "reset" })}>
          Reset view
        </button>
      </div>
      <p className="spatial-help">
        Drag to rotate. Touch: one finger rotates; two fingers zoom. Keyboard:
        focus the scene, use arrows to explore, W/A/S/D to rotate, +/− to zoom
        and R to reset. All capabilities also have buttons above.
      </p>
      <GestureControls
        onGesture={handleGesture}
        onStatus={(status) => {
          setCameraStatus(status);
          if (status === "calibrating") act({ type: "calibrate" });
          else if (status === "lost") act({ type: "tracking-lost" });
          else act({ type: "release" });
          if (status === "off" || status === "error") {
            setPointer(null);
            setScenePointer(null);
          }
        }}
      />
      {pointer && cameraStatus === "tracking" && (
        <div
          className="spatial-cursor"
          style={{ left: `${pointer.x * 100}%`, top: `${pointer.y * 100}%` }}
          aria-hidden="true"
        >
          <span />
        </div>
      )}
    </div>
  );
}
export default SpatialExperience;
