"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { capabilities } from "@/content/site";

export function Navigation() {
  const [mega, setMega] = useState(false),
    [mobile, setMobile] = useState(false);
  const path = usePathname();
  const root = useRef<HTMLElement>(null),
    trigger = useRef<HTMLButtonElement>(null),
    mobileTrigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" && (mega || mobile)) {
        setMega(false);
        setMobile(false);
        (mobile ? mobileTrigger : trigger).current?.focus();
      }
    };
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) {
        setMega(false);
        setMobile(false);
      }
    };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", outside);
    };
  }, [mega, mobile]);
  const close = () => {
    setMega(false);
    setMobile(false);
  };
  const nav = [
    ["Industries", "/industries"],
    ["Work", "/work"],
    ["Company", "/company"],
    ["Aegis AI", "/aegis-ai"],
  ];
  return (
    <header
      className="site-header"
      ref={root}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setMega(false);
        }
      }}
    >
      <div className="nav-shell">
        <Link
          className="brand"
          href="/"
          aria-label="Vardyn Labs home"
          onClick={close}
        >
          <span className="brand-icon" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>
            vardyn <span className="brand-labs">labs</span>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <button
            ref={trigger}
            className={mega ? "nav-trigger active" : "nav-trigger"}
            aria-expanded={mega}
            aria-controls="capability-menu"
            onClick={() => setMega(!mega)}
          >
            Capabilities <span className="chevron" aria-hidden="true" />
          </button>
          {nav.map(([name, url]) => (
            <Link
              key={url}
              href={url}
              aria-current={path === url ? "page" : undefined}
              onClick={close}
            >
              {name}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <Link className="experience-link" href="/experience" onClick={close}>
            <span aria-hidden="true">◈</span> Explore in 3D
          </Link>
          <Link className="button button-small" href="/contact" onClick={close}>
            Let&apos;s Talk
          </Link>
          <button
            ref={mobileTrigger}
            className="mobile-toggle"
            aria-label={
              mobile ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobile}
            aria-controls="mobile-navigation"
            onClick={() => {
              setMobile(!mobile);
              setMega(false);
            }}
          >
            {mobile ? "Close" : "Menu"}{" "}
            <span aria-hidden="true">{mobile ? "×" : "☰"}</span>
          </button>
        </div>
      </div>
      {mega && (
        <nav
          id="capability-menu"
          className="mega-menu"
          aria-label="Capabilities"
        >
          <div className="mega-intro">
            <span className="eyebrow">THE VARDYN ECOSYSTEM</span>
            <h2>Connected by design.</h2>
            <Link href="/capabilities" onClick={close}>
              Explore all capabilities
            </Link>
          </div>
          <div className="mega-links">
            {capabilities.map((c) => (
              <Link href={c.path} key={c.id} onClick={close}>
                <span className="mono">{c.verb}</span>
                <strong>{c.title}</strong>
                <small>{c.short}</small>
              </Link>
            ))}
          </div>
        </nav>
      )}
      {mobile && (
        <nav
          id="mobile-navigation"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          <Link href="/capabilities" onClick={close}>
            Capabilities
          </Link>
          {capabilities.map((c) => (
            <Link
              className="mobile-sub"
              key={c.id}
              href={c.path}
              onClick={close}
            >
              {c.title}
            </Link>
          ))}
          {nav.map(([name, url]) => (
            <Link key={url} href={url} onClick={close}>
              {name}
            </Link>
          ))}
          <Link href="/experience" onClick={close}>
            Spatial experience
          </Link>
          <Link href="/contact" onClick={close}>
            Start a conversation
          </Link>
        </nav>
      )}
    </header>
  );
}
