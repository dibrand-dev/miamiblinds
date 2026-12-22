"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
/** Off until the Cloudflare site key is set in Vercel: the forms behave exactly as before. */
export const TURNSTILE_ON = Boolean(SITE_KEY);

let loading: Promise<void> | null = null;
function loadScript() {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.turnstile) return Promise.resolve();
  if (!loading) {
    loading = new Promise<void>((resolve, reject) => {
      const el = document.createElement("script");
      el.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      el.async = true;
      el.onload = () => resolve();
      el.onerror = () => { loading = null; reject(new Error("turnstile")); };
      document.head.appendChild(el);
    });
  }
  return loading;
}

function Widget({ onToken, nonce }: { onToken: (t: string) => void; nonce: number }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let id: string | null = null;
    let gone = false;
    loadScript().then(() => {
      if (gone || !box.current || !window.turnstile) return;
      id = window.turnstile.render(box.current, {
        sitekey: SITE_KEY,
        // Stays invisible unless Cloudflare needs the visitor to do something.
        appearance: "interaction-only",
        callback: (t: string) => onToken(t),
        "expired-callback": () => onToken(""),
        "error-callback": () => onToken(""),
      });
    }).catch(() => onToken(""));
    return () => { gone = true; if (id && window.turnstile) window.turnstile.remove(id); };
  }, [onToken, nonce]);
  return <div ref={box} />;
}

/** Bot check for a form. `widget` renders nothing visible until needed; `getToken` waits briefly for the token. */
export function useTurnstile(): { widget: ReactNode; getToken: () => Promise<string>; reset: () => void } {
  const tokenRef = useRef("");
  const [nonce, setNonce] = useState(0);
  const onToken = useCallback((t: string) => { tokenRef.current = t; }, []);
  const reset = useCallback(() => { tokenRef.current = ""; setNonce((n) => n + 1); }, []);
  const getToken = useCallback(async () => {
    if (!TURNSTILE_ON) return "";
    for (let i = 0; i < 50 && !tokenRef.current; i++) await new Promise((r) => setTimeout(r, 150));
    return tokenRef.current;
  }, []);
  return { widget: TURNSTILE_ON ? <Widget onToken={onToken} nonce={nonce} /> : null, getToken, reset };
}
