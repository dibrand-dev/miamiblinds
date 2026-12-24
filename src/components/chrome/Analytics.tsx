"use client";

import Script from "next/script";
import { useEffect } from "react";

type Gtag = (...args: unknown[]) => void;
const send = (name: string, params?: Record<string, unknown>) => {
  const g = (window as unknown as { gtag?: Gtag }).gtag;
  if (g) g("event", name, params);
};

type Ids = { gaId: string; adsId?: string; adsLabel?: string };

/**
 * Google Analytics 4. Renders nothing until the site is live. Also reports phone and WhatsApp clicks.
 * The IDs come from the server (props): SITE_INDEXABLE is not a NEXT_PUBLIC variable, so the
 * browser bundle cannot read it.
 */
export function Analytics({ gaId: GA_ID, adsId: ADS_ID, adsLabel: ADS_LABEL }: Ids) {
  useEffect(() => {
    (window as unknown as { __mbIds?: Ids }).__mbIds = { gaId: GA_ID, adsId: ADS_ID, adsLabel: ADS_LABEL };
    if (!GA_ID) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      const href = a?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) send("phone_click");
      else if (href.includes("wa.me/")) send("whatsapp_click");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [GA_ID, ADS_ID, ADS_LABEL]);

  if (!GA_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');${ADS_ID ? `gtag('config','${ADS_ID}');` : ""}`}
      </Script>
    </>
  );
}

/** Fires the form-submission events on the thank-you page. */
export function LeadEvent({ gaId: GA_ID, adsId: ADS_ID, adsLabel: ADS_LABEL }: Ids) {
  useEffect(() => {
    if (!GA_ID) return;
    send("generate_lead");
    // Same event name the previous site used, already marked as a key event in the Miami Blinds property.
    send("consulta_por_formulario");
    if (ADS_ID && ADS_LABEL) send("conversion", { send_to: `${ADS_ID}/${ADS_LABEL}` });
  }, [GA_ID, ADS_ID, ADS_LABEL]);
  return null;
}


/**
 * Called by the contact forms right after a successful submit (they show the confirmation in
 * place, they do not navigate to /thank-you/). Uses the IDs the Analytics component published.
 */
export function trackLead() {
  const ids = (window as unknown as { __mbIds?: Ids }).__mbIds;
  if (!ids?.gaId) return;
  send("generate_lead");
  send("consulta_por_formulario");
  if (ids.adsId && ids.adsLabel) send("conversion", { send_to: `${ids.adsId}/${ids.adsLabel}` });
}
