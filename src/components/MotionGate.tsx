"use client";

import { useEffect } from "react";

/** Decorative hero animations start on the visitor's first interaction (or after a long idle fallback), so
 *  they never compete with first paint and interactivity. This keeps Total Blocking Time / INP clean.
 *  CSS gates the animations behind `html.motion-ok`. */
export default function MotionGate({ fallbackMs = 5000 }: { fallbackMs?: number }) {
  useEffect(() => {
    const root = document.documentElement;
    const events = ["scroll", "pointerdown", "pointermove", "keydown", "touchstart"] as const;
    const start = () => {
      root.classList.add("motion-ok");
      events.forEach((e) => window.removeEventListener(e, start));
      window.clearTimeout(timer);
    };
    const timer = window.setTimeout(start, fallbackMs);
    events.forEach((e) => window.addEventListener(e, start, { passive: true, once: true }));
    return () => {
      events.forEach((e) => window.removeEventListener(e, start));
      window.clearTimeout(timer);
    };
  }, [fallbackMs]);
  return null;
}
