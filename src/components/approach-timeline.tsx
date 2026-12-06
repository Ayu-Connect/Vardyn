"use client";
import { useEffect, useRef } from "react";
import { approach } from "@/content/site";
import "./approach-timeline.css";
export function ApproachTimeline({ detailed = false }: { detailed?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      visible = false;
    const update = () => {
      frame = 0;
      if (!visible && !media.matches) return;
      const bounds = element.getBoundingClientRect();
      const progress = media.matches
        ? 1
        : Math.max(
            0,
            Math.min(
              1,
              (window.innerHeight * 0.85 - bounds.top) /
                (Math.min(bounds.height, window.innerHeight) * 0.85),
            ),
          );
      element.style.setProperty("--story-progress", String(progress));
      element
        .querySelectorAll<HTMLElement>(".journey-node")
        .forEach(
          (node, i) =>
            (node.style.transform = `translateY(${(1 - progress) * [22, -20, 35, -12, 18][i]}px) rotate(${(1 - progress) * [10, -12, 15, -8, 8][i]}deg)`),
        );
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible) request();
    });
    observer.observe(element);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    media.addEventListener("change", request);
    request();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      media.removeEventListener("change", request);
    };
  }, []);
  return (
    <div ref={root} className="approach-story">
      <div
        className="journey-diagram"
        role="img"
        aria-label="Five business systems becoming one connected architecture as discovery progresses to evolution"
      >
        <span className="journey-connection" />
        {approach.map((item, i) => (
          <div className="journey-node" key={item.name}>
            <span className="journey-node-symbol" aria-hidden="true">
              <i />
            </span>
            <span>{item.name}</span>
            <small>
              {
                ["Context", "Blueprint", "Product", "Connections", "Feedback"][
                  i
                ]
              }
            </small>
          </div>
        ))}
      </div>
      <ol className={detailed ? "approach-detail" : "approach-line"}>
        {approach.map((item, i) => (
          <li key={item.name}>
            <span className="mono">0{i + 1}</span>
            {detailed ? <h2>{item.name}</h2> : <h3>{item.name}</h3>}
            <div>
              <p>{item.text}</p>
              {detailed && <strong>{item.deliverable}</strong>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
