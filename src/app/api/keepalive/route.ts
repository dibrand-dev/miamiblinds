import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "@/lib/supabase/env";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Called once a day by a Vercel cron (see vercel.json). A tiny public read keeps the Supabase Free project
 * from being paused after a week without traffic. It reads one published row and returns nothing else.
 * If CRON_SECRET is set in Vercel, only Vercel's cron call (which sends it) is accepted.
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  const db = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
  const { error } = await db.from("faqs").select("id").limit(1);
  if (error) {
    console.error("[keepalive] Supabase read failed", error.message);
    return NextResponse.json({ ok: false }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
