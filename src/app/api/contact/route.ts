import { NextResponse } from "next/server";
import { PRODUCT_OPTIONS, validateContact, type ContactInput } from "@/lib/contact";
import { SITE_NAME } from "@/config/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const str = (x: unknown, max = 5000) => (typeof x === "string" ? x.trim().slice(0, max) : "");
const esc = (t: string) =>
  t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * Lead delivery is email-first: if the email is not sent, the visitor sees an honest error
 * (never a fake "thank you"). Saving the lead in Supabase comes later and is best effort.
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
  if (!(PRODUCT_OPTIONS as readonly string[]).includes(input.product)) input.product = "Not sure yet";

  const apiKey = process.env.BREVO_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    // Not configured yet (the keys are loaded by the owner directly in Vercel).
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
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
    if (!res.ok) return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  } catch {
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
