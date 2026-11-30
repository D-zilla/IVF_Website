"use client";

import { useEffect } from "react";
import Script from "next/script";
import { CLARITY_ID, GA_ID, track } from "@/lib/analytics";

/**
 * Loads Google Analytics 4 and Microsoft Clarity when their IDs are set
 * (NEXT_PUBLIC_GA_ID, NEXT_PUBLIC_CLARITY_ID), and records the site's key
 * conversions: WhatsApp, phone and Calendly clicks plus completed Calendly
 * bookings. Form submissions are tracked in <ConsultationForm>.
 *
 * Nothing loads, and nothing is tracked, when the IDs are unset (local dev,
 * previews without IDs).
 */
export function Analytics() {
  const enabled = Boolean(GA_ID || CLARITY_ID);

  useEffect(() => {
    if (!enabled) return;

    function handleClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const location = window.location.pathname;

      if (href.startsWith("tel:")) {
        track("click_phone", { phone_number: href.slice(4), link_location: location });
      } else if (href.includes("wa.me/") || href.includes("api.whatsapp.com")) {
        track("click_whatsapp", { link_location: location });
      } else if (href.includes("calendly.com")) {
        track("open_booking", { link_location: location });
      }
    }

    // Calendly posts a message to the page when a booking is completed.
    function handleMessage(event: MessageEvent) {
      if (event.origin !== "https://calendly.com") return;
      const name = (event.data as { event?: string } | null)?.event;
      if (name === "calendly.event_scheduled") {
        track("book_appointment", { method: "calendly" });
      }
    }

    document.addEventListener("click", handleClick, { capture: true });
    window.addEventListener("message", handleMessage);
    return () => {
      document.removeEventListener("click", handleClick, { capture: true });
      window.removeEventListener("message", handleMessage);
    };
  }, [enabled]);

  return (
    <>
      {GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GA_ID}', { anonymize_ip: true });`}
          </Script>
        </>
      )}
      {CLARITY_ID && (
        <Script id="clarity-init" strategy="lazyOnload">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "${CLARITY_ID}");`}
        </Script>
      )}
    </>
  );
}
