"use client";

import { useId, useState, type FormEvent } from "react";
import { Icon } from "../Icon";
import { Button } from "../ui/Button";
import { trackLead } from "../chrome/Analytics";
import { useTurnstile } from "../ui/Turnstile";
import { PHONE_DISPLAY, PHONE_TEL } from "@/config/site";
import { AREAS } from "@/content/areas";
import { CONTACT_PAGE_PRODUCTS, validateContact, type ContactErrors, type ContactInput } from "@/lib/contact";
import f from "../home/ContactSection.module.css";
import s from "./Page.module.css";

const CITIES = [...AREAS.flatMap((a) => a.cities), "Other"];
const EMPTY: ContactInput = { name: "", phone: "", email: "", city: "", product: "", message: "" };

export function ContactPageForm() {
  const uid = useId();
  const [v, setV] = useState<ContactInput>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [hp, setHp] = useState("");
  const ts = useTurnstile();
  const set = (k: keyof ContactInput) => (val: string) => setV((x) => ({ ...x, [k]: val }));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    const errs = validateContact(v);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setStatus("sending");
    try {
      const turnstileToken = await ts.getToken();
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...v, product: v.product || "Not sure yet", website: hp, turnstileToken }),
      });
      if (res.ok) {
        trackLead();
        return setStatus("sent");
      }
      ts.reset();
      if (res.status === 422) {
        const data = (await res.json().catch(() => null)) as { fields?: ContactErrors } | null;
        setErrors(data?.fields ?? {});
        return setStatus("idle");
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  const input = (k: "name" | "phone" | "email", label: string, type: string, placeholder: string, auto: string, required?: boolean) => {
    const fid = `${uid}-${k}`;
    const err = errors[k];
    return (
      <div className={f.field}>
        <label htmlFor={fid} className={f.label}>
          {label}
          {required && <span className={f.req} aria-hidden="true"> *</span>}
        </label>
        <input
          id={fid}
          name={k}
          type={type}
          autoComplete={auto}
          placeholder={placeholder}
          required={required}
          value={v[k]}
          onChange={(e) => set(k)(e.target.value)}
          aria-invalid={err ? true : undefined}
          aria-describedby={err ? `${fid}-err` : undefined}
          className={`${f.input} ${err ? f.inputErr : ""}`}
        />
        {err && <span id={`${fid}-err`} role="alert" className={f.err}>{err}</span>}
      </div>
    );
  };

  return (
    <div className={s.ctForm} data-reveal="1">
      <h2 id="form-h" className={s.ctFormH}>Request your free consultation</h2>
      <p className={s.ctFormP}>Need a repair? Tell us what you have and we will take a look.</p>
      {status === "sent" ? (
        <div role="status" className={f.thanks}>
          <span className={f.thanksIcon}><Icon name="check" size={28} /></span>
          <h3 className={f.thanksH}>Thank you.</h3>
          <p className={f.thanksP}>We&apos;ve received your request and will call you shortly to schedule your visit.</p>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate aria-label="Consultation request" className={f.form} style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))" }}>
          {input("name", "Full name", "text", "Your name", "name", true)}
          {input("phone", "Phone", "tel", "(000) 000-0000", "tel", true)}
          {input("email", "Email", "email", "you@email.com", "email")}
          <div className={f.field}>
            <label htmlFor={`${uid}-city`} className={f.label}>City</label>
            <select id={`${uid}-city`} name="city" autoComplete="address-level2" value={v.city} onChange={(e) => set("city")(e.target.value)} className={f.input}>
              <option value="">Select your city</option>
              {CITIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className={`${f.field} ${f.full}`}>
            <label htmlFor={`${uid}-product`} className={f.label}>Product of interest</label>
            <select id={`${uid}-product`} name="product" value={v.product} onChange={(e) => set("product")(e.target.value)} className={f.input}>
              <option value="">Select a product (optional)</option>
              {CONTACT_PAGE_PRODUCTS.map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>
          <div className={`${f.field} ${f.full}`}>
            <label htmlFor={`${uid}-message`} className={f.label}>Message</label>
            <textarea id={`${uid}-message`} name="message" rows={3} placeholder="Tell us about your windows (optional)" value={v.message} onChange={(e) => set("message")(e.target.value)} className={`${f.input} ${f.textarea}`} />
            {errors.message && <span className={f.err}>{errors.message}</span>}
          </div>
          <div aria-hidden="true" className={f.hp}>
            <label>Company<input type="text" name="website" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} /></label>
          </div>
          <div className={f.full}>
            {ts.widget}
            <Button type="submit" size="lg" fullWidth disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Request My Free Consultation"}
            </Button>
            {status === "error" ? (
              <p role="alert" className={f.fail}>
                We couldn&apos;t send your request. Please call us at <a href={PHONE_TEL}>{PHONE_DISPLAY}</a> and we&apos;ll set up your visit.
              </p>
            ) : (
              <p className={f.note}>No obligation. We&apos;ll call you to schedule a time that works.</p>
            )}
            {Object.keys(errors).length > 0 && (
              <p role="alert" className={f.fail}>Please fix the highlighted fields and try again.</p>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
