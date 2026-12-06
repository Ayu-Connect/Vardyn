"use client";
import { useState } from "react";
import Link from "next/link";
import { capabilities } from "@/content/site";
export function CapabilityExplorer() {
  const [active, setActive] = useState(0);
  const current = capabilities[active];
  return (
    <div className="capability-explorer">
      <div
        className="capability-tabs"
        role="tablist"
        aria-label="Vardyn capabilities"
      >
        {capabilities.map((c, i) => (
          <button
            key={c.id}
            id={`tab-${c.id}`}
            role="tab"
            aria-selected={active === i}
            aria-controls={`panel-${c.id}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) {
                e.preventDefault();
                const next =
                  e.key === "Home"
                    ? 0
                    : e.key === "End"
                      ? 5
                      : (active + (e.key === "ArrowRight" ? 1 : 5)) % 6;
                setActive(next);
                document
                  .getElementById(`tab-${capabilities[next].id}`)
                  ?.focus();
              }
            }}
          >
            <span
              className={`capability-glyph glyph-${i}`}
              aria-hidden="true"
            />
            {c.verb}
          </button>
        ))}
      </div>
      <div
        className="capability-panel"
        id={`panel-${current.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${current.id}`}
        tabIndex={0}
      >
        <div>
          <span className="eyebrow">
            {current.verb.toUpperCase()} / {current.title.toUpperCase()}
          </span>
          <h3>{current.short}</h3>
          <p>{current.description}</p>
          <Link className="text-link" href={current.path}>
            Explore {current.title}
          </Link>
        </div>
        <ul>
          {current.services.slice(0, 6).map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
      <div className="explorer-foot">
        <span className="mono">
          Different disciplines. Shared intelligence.
        </span>
        <Link href="/experience">Enter the spatial ecosystem</Link>
      </div>
    </div>
  );
}
