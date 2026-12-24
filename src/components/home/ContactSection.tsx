"use client";

import { trackLead } from "../chrome/Analytics";
import Image from "next/image";
import { useId, useState, type FormEvent } from "react";
import { Icon } from "../Icon";
import { Button } from "../ui/Button";
import { useTurnstile } from "../ui/Turnstile";
import { PHONE_DISPLAY, PHONE_TEL } from "@/config/site";
import { PRODUCT_OPTIONS, validateContact, type ContactErrors, type ContactInput } from "@/lib/contact";
import s from "./ContactSection.module.css";

const EMPTY: ContactInput = { name: "", phone: "", email: "", city: "", product: "Plantation Shutters", message: "" };

type Status = "idle" | "sending" | "sent" | "error";

export function ContactSection({
  id = "contact",
  heading = "Book your free in-home consultation.",
  accent = "Let's design your space",
  image,
  product = "Plantation Shutters",
}: {
  id?: string;
  heading?: string;
  accent?: string;
  image?: string;
  product?: string;
}) {
  const uid = useId();
  const [v, setV] = useState<ContactInput>({
    ...EMPTY,
    product: (PRODUCT_OPTIONS as readonly string[]).includes(product) ? product : EMPTY.product,
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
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
        body: JSON.stringify({ ...v, website: hp, turnstileToken }),
      });
      if (res.ok) {
        trackLead();
        setStatus("sent");
        return;
      }
      ts.reset();
      if (res.status === 422) {
        const data = (await res.json().catch(() => null)) as { fields?: ContactErrors } | null;
        setErrors(data?.fields ?? {});
        setStatus("idle");
        return;
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  const field = (
    k: keyof ContactInput,
    label: string,
    opts: { type?: string; placeholder: string; required?: boolean; auto?: string },
  ) => {
    const fid = `${uid}-${k}`;
    const err = errors[k];
    return (
      <div className={s.field}>
        <label htmlFor={fid} className={s.label}>
          {label}
          {opts.required && <span className={s.req} aria-hidden="true"> *</span>}
        </label>
        <input
          id={fid}
          name={k}
          type={opts.type ?? "text"}
          autoComplete={opts.auto}
          placeholder={opts.placeholder}
          required={opts.required}
          value={v[k]}
          onChange={(e) => set(k)(e.target.value)}
          aria-invalid={err ? true : undefined}
          aria-describedby={err ? `${fid}-err` : undefined}
          className={`${s.input} ${err ? s.inputErr : ""}`}
        />
        {err && (
          <span id={`${fid}-err`} className={s.err}>
            {err}
          </span>
        )}
      </div>
    );
  };

  return (
    <section id={id} aria-labelledby={`${uid}-h`} className={s.section}>
      <Image src={image ? `/images/sample/${image}.png` : "/images/footer-cta-bedroom.jpg"} alt="" fill sizes="100vw" className={s.bg} />
      <div aria-hidden="true" className={s.overlay} />
      <div className={s.inner}>
        <div className={s.copy}>
          <div className={s.accent}>{accent}</div>
          <h2 id={`${uid}-h`} className={s.h2}>{heading}</h2>
          <ul className={s.points}>
            <li><Icon name="house" size={22} />We come to you, with samples in hand</li>
            <li><Icon name="pencil-ruler" size={22} />Custom made to your exact windows</li>
            <li><Icon name="circle-check" size={22} />Free and no obligation</li>
          </ul>
        </div>

        <div className={s.card}>
          {status === "sent" ? (
            <div role="status" className={s.thanks}>
              <span className={s.thanksIcon}>
                <Icon name="check" size={28} />
              </span>
              <h3 className={s.thanksH}>Thank you.</h3>
              <p className={s.thanksP}>We&apos;ve received your request and will call you shortly to schedule your visit.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate aria-label="Consultation request" className={s.form}>
              {field("name", "Full name", { placeholder: "Your name", required: true, auto: "name" })}
              {field("phone", "Phone", { type: "tel", placeholder: "(000) 000-0000", required: true, auto: "tel" })}
              {field("email", "Email", { type: "email", placeholder: "you@email.com", auto: "email" })}
              {field("city", "City", { placeholder: "e.g. Coral Gables", auto: "address-level2" })}
              <div className={`${s.field} ${s.full}`}>
                <label htmlFor={`${uid}-product`} className={s.label}>Product of interest</label>
                <select
                  id={`${uid}-product`}
                  name="product"
                  value={v.product}
                  onChange={(e) => set("product")(e.target.value)}
                  className={s.input}
                >
                  {PRODUCT_OPTIONS.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>
              <div className={`${s.field} ${s.full}`}>
                <label htmlFor={`${uid}-message`} className={s.label}>Message</label>
                <textarea
                  id={`${uid}-message`}
                  name="message"
                  rows={3}
                  placeholder="Tell us about your windows (optional)"
                  value={v.message}
                  onChange={(e) => set("message")(e.target.value)}
                  className={`${s.input} ${s.textarea}`}
                />
                {errors.message && <span className={s.err}>{errors.message}</span>}
              </div>
              {/* Honeypot: hidden from people and assistive tech; bots fill it. */}
              <div aria-hidden="true" className={s.hp}>
                <label>
                  Website
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
                </label>
              </div>
              <div className={s.full}>
                {ts.widget}
                <Button type="submit" size="lg" fullWidth disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Request My Free Consultation"}
                </Button>
                {status === "error" ? (
                  <p role="alert" className={s.fail}>
                    We couldn&apos;t send your request. Please call us at{" "}
                    <a href={PHONE_TEL}>{PHONE_DISPLAY}</a> and we&apos;ll set up your visit.
                  </p>
                ) : (
                  <p className={s.note}>No obligation. We&apos;ll call you to schedule a time that works.</p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
