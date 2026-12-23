"use client";

import Script from "next/script";
import { useEffect } from "react";
import { ADS_ID, ADS_LABEL, GA_ID } from "@/config/site";

type Gtag = (...args: unknown[]) => void;
const send = (name: string, params?: Record<string, unknown>) => {
  const g = (window as unknown as { gtag?: Gtag }).gtag;
  if (g) g("event", name, params);
};

/** Google Analytics 4. Renders nothing until the site is live. Also reports phone and WhatsApp clicks. */
export function Analytics() {
  useEffect(() => {
    if (!GA_ID) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      const href = a?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) send("phone_click");
      else if (href.includes("wa.me/")) send("whatsapp_click");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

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
export function LeadEvent() {
  useEffect(() => {
    if (!GA_ID) return;
    send("generate_lead");
    // Same event name the previous site used, already marked as a key event in the Miami Blinds property.
    send("consulta_por_formulario");
    if (ADS_ID && ADS_LABEL) send("conversion", { send_to: `${ADS_ID}/${ADS_LABEL}` });
  }, []);
  return null;
}
