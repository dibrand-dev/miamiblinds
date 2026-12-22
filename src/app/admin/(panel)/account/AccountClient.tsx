"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Icon } from "@/components/Icon";
import { createClient } from "@/lib/supabase/browser";

const MIN = 12;

export default function AccountClient({ email }: { email: string }) {
  const [cur, setCur] = useState("");
  const [next, setNext] = useState("");
  const [again, setAgain] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 3600); return () => clearTimeout(t); }, [toast]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    setErr("");
    if (!cur) return setErr("Enter your current password");
    if (next.length < MIN) return setErr(`The new password needs at least ${MIN} characters`);
    if (!/[a-zA-Z]/.test(next) || !/\d/.test(next)) return setErr("Use letters and numbers in the new password");
    if (next === cur) return setErr("The new password must be different from the current one");
    if (next !== again) return setErr("The two new passwords don't match");
    setBusy(true);
    const supabase = createClient();
    // Re-check the current password first, so a session left open on a shared computer can't change it.
    const check = await supabase.auth.signInWithPassword({ email, password: cur });
    if (check.error) {
      setBusy(false);
      return setErr("The current password is incorrect");
    }
    const { error } = await supabase.auth.updateUser({ password: next });
    setBusy(false);
    if (error) {
      const m = error.message.toLowerCase();
      return setErr(m.includes("same") ? "The new password must be different from the current one" : m.includes("weak") || m.includes("pwned") || m.includes("compromised") ? "That password is too easy to guess. Try a longer, less common one." : "Couldn't change the password. Try again in a moment.");
    }
    setCur(""); setNext(""); setAgain("");
    setToast("Password changed");
  }

  const type = show ? "text" : "password";
  return (
    <>
      <div className="pg">
        <div className="hd">
          <div><h1 className="ad-h1">My account</h1><p className="pg-sub">{email}</p></div>
        </div>
        <form onSubmit={onSubmit} noValidate aria-label="Change password" style={{ maxWidth: 520 }}>
          <h3 className="cap" id="pw-t">Change password</h3>
          {err && <div className="err-banner" role="alert"><span>{err}</span></div>}
          <div className="il" role="group" aria-labelledby="pw-t">
            <div className="ilr">
              <label className="ilr-lw">
                <span className="ilr-l">Current password</span>
                <input className="ilr-in" type={type} autoComplete="current-password" value={cur} onChange={(e) => setCur(e.target.value)} placeholder="Required" />
              </label>
              <button type="button" className="ico-btn" aria-label={show ? "Hide passwords" : "Show passwords"} onClick={() => setShow((s) => !s)}><Icon name={show ? "eye-off" : "eye"} size={20} /></button>
            </div>
            <div className="ilr">
              <label className="ilr-lw">
                <span className="ilr-l">New password</span>
                <input className="ilr-in" type={type} autoComplete="new-password" value={next} onChange={(e) => setNext(e.target.value)} placeholder={`At least ${MIN} characters`} aria-describedby="pw-h" />
              </label>
            </div>
            <div className="ilr">
              <label className="ilr-lw">
                <span className="ilr-l">Repeat new password</span>
                <input className="ilr-in" type={type} autoComplete="new-password" value={again} onChange={(e) => setAgain(e.target.value)} placeholder="Required" />
              </label>
            </div>
          </div>
          <p className="sec" id="pw-h" style={{ margin: "10px 2px 18px" }}>Use at least {MIN} characters, with letters and numbers. A phrase of a few words works well.</p>
          <button type="submit" className="btn btn-primary" disabled={busy} aria-busy={busy}>
            {busy && <span className="spin" aria-hidden="true" />}
            <span>{busy ? "Saving…" : "Change password"}</span>
          </button>
        </form>
      </div>
      {toast && <div className="toast-w" role="status"><div className="toast">{toast}</div></div>}
    </>
  );
}
