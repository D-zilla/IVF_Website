// Privacy-safe analytics helpers.
//
// RULE: never pass anything a visitor typed (name, phone, email, medical
// details) to track(). Events carry only what happened and where.

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";
export const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID ?? "";

type EventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    clarity?: (...args: unknown[]) => void;
  }
}

/** Sends a GA4 event and tags the Clarity session. No-op when analytics is off. */
export function track(event: string, params: EventParams = {}): void {
  if (typeof window === "undefined") return;
  window.gtag?.("event", event, params);
  window.clarity?.("event", event);
}
