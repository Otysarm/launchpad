/** Fire-and-forget conversion events. Works with Plausible and/or Google Analytics if either is loaded. */
type Props = Record<string, string | number | boolean>;
declare global {
  interface Window {
    plausible?: (event: string, opts?: { props?: Props }) => void;
    gtag?: (...args: unknown[]) => void;
  }
}
export function track(event: string, props?: Props) {
  if (typeof window === "undefined") return;
  try {
    window.plausible?.(event, props ? { props } : undefined);
    window.gtag?.("event", event, props);
  } catch {
    /* analytics must never break the page */
  }
}
