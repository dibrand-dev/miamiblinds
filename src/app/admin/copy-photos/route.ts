import { randomUUID } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { createClient, getAdmin } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
const GOOGLE_AVATAR = "https://lh3.googleusercontent.com/";

/**
 * Admin-only, idempotent. Copies testimonial profile photos that still point at Google
 * into our own storage bucket, so the site does not hotlink them. Open it while signed in.
 */
export async function GET() {
  if (!(await getAdmin())) return NextResponse.json({ error: "Not authorized" }, { status: 401 });
  const supabase = await createClient();
  const { data, error } = await supabase.from("testimonials").select("id,avatar_path").like("avatar_path", `${GOOGLE_AVATAR}%`);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  let copied = 0;
  const failed: string[] = [];
  for (const row of data ?? []) {
    try {
      const res = await fetch(row.avatar_path as string, { signal: AbortSignal.timeout(8000) });
      const type = (res.headers.get("content-type") ?? "").split(";")[0] ?? "";
      const ext = TYPES[type];
      const buf = await res.arrayBuffer();
      if (!res.ok || !ext || buf.byteLength > 2 * 1024 * 1024) throw new Error("bad image");
      const path = `testimonials/${randomUUID()}.${ext}`;
      const up = await supabase.storage.from("media").upload(path, buf, { contentType: type, cacheControl: "31536000" });
      if (up.error) throw up.error;
      const upd = await supabase.from("testimonials").update({ avatar_path: path }).eq("id", row.id);
      if (upd.error) throw upd.error;
      copied++;
    } catch {
      failed.push(row.id as string);
    }
  }
  revalidateTag("testimonials", "max");
  revalidatePath("/", "layout");
  return NextResponse.json({ copied, failed: failed.length, remaining: failed });
}
