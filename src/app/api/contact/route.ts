import { NextResponse } from "next/server";
import { ALLOWED_PRODUCTS, validateContact, type ContactInput } from "@/lib/contact";
import { SITE_NAME } from "@/config/site";
import { serviceClient } from "@/lib/supabase/service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const str = (x: unknown, max = 5000) => (typeof x === "string" ? x.trim().slice(0, max) : "");
const esc = (t: string) =>
  t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * Every request is stored in Supabase (when the service key is set) and emailed through Brevo.
 * The visitor sees success if at least one of the two worked; an honest error otherwise
 * (never a fake "thank you").
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: a hidden field real visitors never fill. Pretend success so bots move on.
  if (str(body.website)) return NextResponse.json({ ok: true });

  const input: ContactInput = {
    name: str(body.name, 200),
    phone: str(body.phone, 60),
    email: str(body.email, 200),
    city: str(body.city, 200),
    product: str(body.product, 80),
    message: str(body.message, 2500),
  };
  const errors = validateContact(input);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, error: "validation", fields: errors }, { status: 422 });
  }
  if (!ALLOWED_PRODUCTS.includes(input.product)) input.product = "Not sure yet";

  // 1. Store the lead first, so it is never lost if the email provider fails.
  let saved = false;
  const db = serviceClient();
  if (db) {
    const { error } = await db.from("leads").insert({
      name: input.name,
      phone: input.phone,
      email: input.email || null,
      city: input.city || null,
      product: input.product,
      message: input.message || null,
    });
    saved = !error;
  }

  // 2. Email the owner.
  const apiKey = process.env.BREVO_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    // Email not configured yet (the keys are loaded by the owner directly in Vercel).
    if (saved) console.error("[contact] email not configured: missing", [!apiKey && "BREVO_API_KEY", !to && "CONTACT_TO_EMAIL", !from && "CONTACT_FROM_EMAIL"].filter(Boolean).join(","));
    return saved ? NextResponse.json({ ok: true, email: "not_configured" }) : NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const rows: [string, string][] = [
    ["Name", input.name],
    ["Phone", input.phone],
    ["Email", input.email || "—"],
    ["City", input.city || "—"],
    ["Product", input.product],
    ["Message", input.message || "—"],
  ];
  const html =
    `<h2>New consultation request</h2><table cellpadding="6">` +
    rows.map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`).join("") +
    `</table>`;

  try {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": apiKey, "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({
        sender: { name: SITE_NAME, email: from },
        to: [{ email: to }],
        ...(input.email ? { replyTo: { email: input.email, name: input.name } } : {}),
        subject: `New consultation request: ${input.name}`,
        htmlContent: html,
      }),
    });
    if (res.ok) return NextResponse.json({ ok: true, email: "sent" });
    {
      // Log the provider's reason (no secrets, no visitor data) so it shows in Vercel runtime logs.
      const reason = (await res.text()).slice(0, 300);
      console.error("[contact] Brevo rejected the email", res.status, reason);
      if (!saved) return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
      return NextResponse.json({ ok: true, email: "failed", brevoStatus: res.status, brevoReason: reason });
    }
  } catch (e) {
    console.error("[contact] Brevo request failed", e instanceof Error ? e.message : "unknown");
    if (!saved) return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true, email: "failed" });
}
