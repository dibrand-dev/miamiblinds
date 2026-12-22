/* eslint-disable @next/next/no-img-element -- fixed brand logo */
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/browser";
import { Icon } from "@/components/Icon";

const MIN = 12;
type Phase = "checking" | "ready" | "invalid";

export default function ResetForm() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("checking");
  const [next, setNext] = useState("");
  const [again, setAgain] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    (async () => {
      const supabase = createClient();
      const url = new URL(window.location.href);
      const hadCode = url.searchParams.has("code");
      const failed = url.searchParams.has("error") || url.searchParams.has("error_code") || url.hash.includes("error");
      // The browser client trades the code in the URL for a session on its own when it starts.
      // getSession() waits for that to finish; trading the code again by hand would fail, the code works only once.
      const { data } = await supabase.auth.getSession();
      if (hadCode) window.history.replaceState(null, "", url.pathname);
      // Only a session that came from a recovery link may set a password here without the current one.
      setPhase(hadCode && !failed && data.session ? "ready" : "invalid");
    })();
  }, []);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    setErr("");
    if (next.length < MIN) return setErr(`The new password needs at least ${MIN} characters`);
    if (!/[a-zA-Z]/.test(next) || !/\d/.test(next)) return setErr("Use letters and numbers in the new password");
    if (next !== again) return setErr("The two passwords don't match");
    setBusy(true);
    const { error } = await createClient().auth.updateUser({ password: next });
    if (error) {
      setBusy(false);
      const m = error.message.toLowerCase();
      return setErr(m.includes("same") ? "Choose a password you haven't used before" : m.includes("weak") || m.includes("pwned") || m.includes("compromised") ? "That password is too easy to guess. Try a longer, less common one." : "Couldn't change the password. Request a new link and try again.");
    }
    router.replace("/admin/");
    router.refresh();
  }

  const type = show ? "text" : "password";
  return (
    <main className="lg" id="ad-main">
      <div className="lg-card">
        <img className="lg-logo" src="/brand/logo.png" alt="Miami Blinds" />
        <h1 className="ad-h1 lg-h1">Choose a new password</h1>
        {phase === "checking" && <p className="sec lg-sub" role="status">Checking your link…</p>}
        {phase === "invalid" && (
          <>
            <p className="sec lg-sub" role="alert">This link is invalid or has expired. Links work once, and only in the browser where you asked for them.</p>
            <Link href="/admin/forgot/" className="btn btn-primary btn-lg btn-block" style={{ textDecoration: "none", textAlign: "center" }}>Request a new link</Link>
          </>
        )}
        {phase === "ready" && (
          <form className="lg-form" onSubmit={onSubmit} noValidate aria-label="Choose a new password">
            {err && (<div className="lg-err" id="rs-err" role="alert"><Icon name="x" size={18} /><span>{err}</span></div>)}
            <div className={err ? "il il-err" : "il"}>
              <div className="ilr">
                <label className="ilr-lw">
                  <span className="ilr-l">New password</span>
                  <input className="ilr-in" type={type} autoComplete="new-password" placeholder={`At least ${MIN} characters`} value={next} onChange={(e) => setNext(e.target.value)} aria-describedby={err ? "rs-err" : "rs-h"} />
                </label>
                <button type="button" className="ico-btn" aria-label={show ? "Hide passwords" : "Show passwords"} onClick={() => setShow((s) => !s)}><Icon name={show ? "eye-off" : "eye"} size={20} /></button>
              </div>
              <div className="ilr">
                <label className="ilr-lw">
                  <span className="ilr-l">Repeat new password</span>
                  <input className="ilr-in" type={type} autoComplete="new-password" placeholder="Required" value={again} onChange={(e) => setAgain(e.target.value)} />
                </label>
              </div>
            </div>
            <p className="sec" id="rs-h" style={{ margin: 0 }}>At least {MIN} characters, with letters and numbers.</p>
            <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={busy} aria-busy={busy}>
              {busy && <span className="spin" aria-hidden="true" />}
              <span>{busy ? "Saving…" : "Save and sign in"}</span>
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
