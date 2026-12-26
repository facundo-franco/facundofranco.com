"use client";

import { createElement, useEffect, useRef } from "react";
import type { CSSProperties, ElementType, ReactNode } from "react";

// One shared observer for the whole page, plus a self-healing fallback so
// above-the-fold content is never left hidden if async callbacks are throttled.
let observer: IntersectionObserver | null = null;
let fallbackArmed = false;

function show(el: Element) {
  el.classList.add("is-visible");
}

function ensureObserver(): IntersectionObserver {
  if (observer) return observer;

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          show(entry.target);
          observer?.unobserve(entry.target);
        }
      }
    },
    // Starts just before an element scrolls in, so it is never blank on screen.
    // The tall top margin counts everything above the viewport as seen, so
    // anchor jumps and fast scrolls leave nothing hidden behind them.
    { rootMargin: "100000px 0px 12% 0px" }
  );

  if (!fallbackArmed) {
    fallbackArmed = true;
    const revealInView = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < vh * 1.12) {
          show(el);
          observer?.unobserve(el);
        }
      });
    };
    requestAnimationFrame(revealInView);
    window.setTimeout(revealInView, 400);
    window.addEventListener("load", revealInView);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) revealInView();
    });
  }

  return observer;
}

/** Observe an element for reveal. */
function registerReveal(el: Element): () => void {
  const io = ensureObserver();
  io.observe(el);
  return () => io.unobserve(el);
}

type RevealProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
  style?: CSSProperties;
  id?: string;
  "aria-label"?: string;
};

export default function Reveal({ as = "div", children, className, delay = 0, style, id, "aria-label": ariaLabel }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-visible");
      return;
    }
    return registerReveal(el);
  }, []);

  const mergedStyle = { ...style, "--reveal-delay": `${delay}ms` } as CSSProperties;

  return createElement(as, { ref, id, "aria-label": ariaLabel, "data-reveal": "", className, style: mergedStyle }, children);
}
