"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export function MotionObserver() {
  const pathname = usePathname();
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("revealed");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}
