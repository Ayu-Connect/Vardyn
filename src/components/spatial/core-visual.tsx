"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { CoreFallback } from "./core-fallback";
import type { SpatialState } from "./interaction-state";
import "./spatial.css";

const CoreCanvas = dynamic(() => import("./core-canvas"), {
  ssr: false,
  loading: () => <CoreFallback />,
});

class CanvasBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <CoreFallback /> : this.props.children;
  }
}

export function CoreVisual({
  interactive = false,
  state,
  onSelect,
  gesturePointer,
  onNodeHover,
}: {
  interactive?: boolean;
  state?: SpatialState;
  onSelect?: (index: number) => void;
  gesturePointer?: { x: number; y: number } | null;
  onNodeHover?: (index: number | null) => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const scrollInput = useRef(0);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(false);
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = matchMedia("(min-width: 960px) and (pointer: fine)");
    let visible = false;
    let hasIntent = interactive;
    const initialScroll = window.scrollY;
    let initialized = false;
    let disposed = false;
    let idleTask: number | null = null;
    let delayTask: number | null = null;
    const eligible = () => interactive || (desktop.matches && !media.matches);
    const cancelInitialization = () => {
      if (idleTask !== null) window.cancelIdleCallback?.(idleTask);
      if (delayTask !== null) window.clearTimeout(delayTask);
      idleTask = null;
      delayTask = null;
    };
    const initialize = () => {
      idleTask = null;
      delayTask = null;
      if (disposed || document.hidden || !eligible() || !visible || initialized)
        return;
      initialized = true;
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("webgl2");
      if (context) {
        context.getExtension("WEBGL_lose_context")?.loseContext();
        setReady(true);
      }
    };
    const scheduleInitialization = () => {
      if (
        !eligible() ||
        !hasIntent ||
        !visible ||
        initialized ||
        delayTask !== null ||
        idleTask !== null
      )
        return;
      if (interactive) {
        initialize();
        return;
      }
      // Desktop WebGL starts only after visitor intent, keeping the original
      // vector Core on the initial render. Other quality fallbacks remain static.
      delayTask = window.setTimeout(() => {
        delayTask = null;
        if ("requestIdleCallback" in window)
          idleTask = window.requestIdleCallback(initialize, { timeout: 2500 });
        else initialize();
      }, 1000);
    };
    const markIntent = () => {
      if (hasIntent || !eligible()) return;
      hasIntent = true;
      scheduleInitialization();
    };
    const updateMedia = () => {
      setReduced(media.matches);
      if (!eligible()) {
        cancelInitialization();
        initialized = false;
        setReady(false);
      } else scheduleInitialization();
    };
    updateMedia();
    media.addEventListener("change", updateMedia);
    desktop.addEventListener("change", updateMedia);
    const updateActive = () => setActive(visible && !document.hidden);
    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        updateActive();
        scheduleInitialization();
      },
      { rootMargin: "100px" },
    );
    observer.observe(element);
    const activityObserver = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      updateActive();
    });
    activityObserver.observe(element);
    const updateVisibility = () => {
      updateActive();
      if (!document.hidden) scheduleInitialization();
    };
    document.addEventListener("visibilitychange", updateVisibility);
    let scrollFrame = 0;
    const updateScroll = () => {
      scrollFrame = 0;
      const bounds = element.getBoundingClientRect();
      if (bounds.bottom > 0 && bounds.top < window.innerHeight) {
        if (Math.abs(window.scrollY - initialScroll) >= 32) markIntent();
        scrollInput.current = Math.max(
          -1,
          Math.min(
            1,
            (window.innerHeight * 0.5 - bounds.top - bounds.height * 0.5) /
              window.innerHeight,
          ),
        );
      }
    };
    const requestScroll = () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll);
    };
    if (!interactive) {
      element.addEventListener("pointerenter", markIntent);
      window.addEventListener("scroll", requestScroll, { passive: true });
      updateScroll();
    }
    return () => {
      disposed = true;
      cancelInitialization();
      observer.disconnect();
      activityObserver.disconnect();
      media.removeEventListener("change", updateMedia);
      desktop.removeEventListener("change", updateMedia);
      document.removeEventListener("visibilitychange", updateVisibility);
      window.removeEventListener("scroll", requestScroll);
      element.removeEventListener("pointerenter", markIntent);
      cancelAnimationFrame(scrollFrame);
    };
  }, [interactive]);
  return (
    <div
      ref={root}
      className={`core-visual${interactive ? " core-visual-interactive" : ""}`}
    >
      <CanvasBoundary>
        {ready ? (
          <CoreCanvas
            active={active}
            reduced={reduced}
            interactive={interactive}
            state={state}
            onSelect={onSelect}
            gesturePointer={gesturePointer}
            onNodeHover={onNodeHover}
            scrollInput={scrollInput}
          />
        ) : (
          <CoreFallback />
        )}
      </CanvasBoundary>
    </div>
  );
}
export default CoreVisual;
