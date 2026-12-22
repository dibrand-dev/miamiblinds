/* eslint-disable @next/next/no-img-element -- fixed brand logo */
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/browser";
import { Icon } from "@/components/Icon";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setErr(false);
    const { error } = await createClient().auth.signInWithPassword({ email: email.trim(), password: pw });
    if (error) {
      setErr(true);
      setBusy(false);
      return;
    }
    router.replace("/admin/");
    router.refresh();
  }

  return (
    <main className="lg" id="ad-main">
      <div className="lg-card">
        
        <img className="lg-logo" src="/brand/logo.png" alt="Miami Blinds" />
        <h1 className="ad-h1 lg-h1">Sign in to manage your website</h1>
        <p className="sec lg-sub">Private area for the Miami Blinds team.</p>
        <form className="lg-form" onSubmit={onSubmit} noValidate aria-label="Sign in">
          {err && (
            <div className="lg-err" id="lg-err" role="alert">
              <Icon name="x" size={18} />
              <span>Incorrect email or password</span>
            </div>
          )}
          <div className={err ? "il il-err" : "il"}>
            <div className="ilr">
              <label className="ilr-lw">
                <span className="ilr-l">Email</span>
                <input className="ilr-in" type="email" name="email" autoComplete="username" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={err} aria-describedby={err ? "lg-err" : undefined} />
              </label>
            </div>
            <div className="ilr">
              <label className="ilr-lw">
                <span className="ilr-l">Password</span>
                <input className="ilr-in" type={show ? "text" : "password"} name="password" autoComplete="current-password" placeholder="Required" value={pw} onChange={(e) => setPw(e.target.value)} aria-invalid={err} aria-describedby={err ? "lg-err" : undefined} />
              </label>
              <button type="button" className="ico-btn" aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow((s) => !s)}>
                <Icon name={show ? "eye-off" : "eye"} size={20} />
              </button>
            </div>
          </div>
          <p className="sec" style={{ margin: "-4px 0 0", textAlign: "right" }}><Link href="/admin/forgot/">Forgot your password?</Link></p>
          <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={busy} aria-busy={busy}>
            {busy && <span className="spin" aria-hidden="true" />}
            <span>{busy ? "Signing in…" : "Sign in"}</span>
          </button>
        </form>
        <p className="sec lg-foot">Authorized team members only.</p>
      </div>
    </main>
  );
}
