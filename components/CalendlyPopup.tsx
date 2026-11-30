"use client";

import { useEffect } from "react";

const CALENDLY_CSS = "https://assets.calendly.com/assets/external/widget.css";
const CALENDLY_JS = "https://assets.calendly.com/assets/external/widget.js";

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: { url: string }) => void;
    };
  }
}

let calendlyLoading: Promise<void> | null = null;

/** Injects Calendly's stylesheet and script once, on demand. */
function loadCalendly(): Promise<void> {
  if (window.Calendly) return Promise.resolve();
  if (calendlyLoading) return calendlyLoading;

  calendlyLoading = new Promise<void>((resolve, reject) => {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = CALENDLY_CSS;
    document.head.appendChild(css);

    const script = document.createElement("script");
    script.src = CALENDLY_JS;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      calendlyLoading = null;
      reject(new Error("Calendly failed to load"));
    };
    document.body.appendChild(script);
  });
  return calendlyLoading;
}

/**
 * Turns any link pointing at calendly.com into a popup-widget trigger.
 *
 * Calendly's ~100 KB of CSS and JS is not loaded with the page; it is fetched
 * the first time a visitor hovers, focuses or clicks a booking link. That keeps
 * it off the critical path for page speed. Links keep working as normal
 * anchors if JavaScript is unavailable or Calendly fails to load.
 */
export function CalendlyPopup() {
  useEffect(() => {
    function findCalendlyLink(event: Event) {
      const target = event.target as Element | null;
      return target?.closest?.<HTMLAnchorElement>('a[href*="calendly.com"]') ?? null;
    }

    // Warm up on intent so the popup usually opens instantly on click.
    function handleIntent(event: Event) {
      if (findCalendlyLink(event)) loadCalendly().catch(() => {});
    }

    function handleClick(event: MouseEvent) {
      // Respect modifier keys / non-left clicks (open in new tab, etc.)
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const link = findCalendlyLink(event);
      if (!link) return;
      const url = link.href;

      event.preventDefault();
      loadCalendly()
        .then(() => window.Calendly?.initPopupWidget({ url }))
        .catch(() => window.open(url, "_blank", "noopener,noreferrer"));
    }

    document.addEventListener("click", handleClick);
    document.addEventListener("pointerover", handleIntent, { passive: true });
    document.addEventListener("focusin", handleIntent);
    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("pointerover", handleIntent);
      document.removeEventListener("focusin", handleIntent);
    };
  }, []);

  return null;
}
