/* eslint-disable @next/next/no-img-element -- fixed brand logo */
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/browser";
import { Icon } from "@/components/Icon";

export default function ForgotForm() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    const v = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(v)) return setErr("Enter a valid email address");
    setBusy(true);
    setErr("");
    const { error } = await createClient().auth.resetPasswordForEmail(v, { redirectTo: `${window.location.origin}/admin/reset/` });
    setBusy(false);
    // The same answer whether or not the address belongs to the team, so the form can't be used to find out who has access.
    if (error && (error.status === 429 || /rate|seconds|limit/i.test(error.message))) return setErr("Too many requests. Wait a few minutes and try again.");
    setSent(true);
  }

  return (
    <main className="lg" id="ad-main">
      <div className="lg-card">
        <img className="lg-logo" src="/brand/logo.png" alt="Miami Blinds" />
        <h1 className="ad-h1 lg-h1">Reset your password</h1>
        {sent ? (
          <>
            <p className="sec lg-sub" role="status">If that address belongs to the team, a link to choose a new password is on its way. It can take a couple of minutes; check spam too.</p>
            <p className="sec lg-foot">Open the link in this same browser.</p>
            <Link href="/admin/login/" className="btn btn-soft btn-lg btn-block" style={{ textDecoration: "none", textAlign: "center" }}>Back to sign in</Link>
          </>
        ) : (
          <>
            <p className="sec lg-sub">Enter your email and we&apos;ll send you a link.</p>
            <form className="lg-form" onSubmit={onSubmit} noValidate aria-label="Reset password">
              {err && (<div className="lg-err" id="fg-err" role="alert"><Icon name="x" size={18} /><span>{err}</span></div>)}
              <div className={err ? "il il-err" : "il"}>
                <div className="ilr">
                  <label className="ilr-lw">
                    <span className="ilr-l">Email</span>
                    <input className="ilr-in" type="email" name="email" autoComplete="username" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={Boolean(err)} aria-describedby={err ? "fg-err" : undefined} />
                  </label>
                </div>
              </div>
              <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={busy} aria-busy={busy}>
                {busy && <span className="spin" aria-hidden="true" />}
                <span>{busy ? "Sending…" : "Send reset link"}</span>
              </button>
            </form>
            <p className="sec lg-foot"><Link href="/admin/login/">Back to sign in</Link></p>
          </>
        )}
      </div>
    </main>
  );
}
