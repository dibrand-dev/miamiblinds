"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { createClient, getAdmin } from "@/lib/supabase/server";
import { FAQ_PAGES } from "@/content/faq-pages";
import { STATIC_ROUTES } from "@/config/routes";
import { fetchChannelFeed, fetchTitle, parseYoutubeLink, probeVideo } from "@/lib/youtube";

export type Result<T = undefined> = { ok: true; data?: T } | { ok: false; error: string };

const MAX_BYTES = 4 * 1024 * 1024;
const TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

async function guard() {
  const admin = await getAdmin();
  if (!admin) throw new Error("Not authorized");
  return createClient();
}

const clean = (v: FormDataEntryValue | null, max: number) => String(v ?? "").trim().slice(0, max);
const bool = (v: FormDataEntryValue | null) => v === "true";

async function storeImage(supabase: Awaited<ReturnType<typeof createClient>>, folder: string, file: File | null, urlValue: string): Promise<string | null | "bad"> {
  if (file && file.size > 0) {
    const ext = TYPES[file.type];
    if (!ext || file.size > MAX_BYTES) return "bad";
    const path = `${folder}/${randomUUID()}.${ext}`;
    const { error } = await supabase.storage.from("media").upload(path, file, { contentType: file.type, cacheControl: "31536000" });
    if (error) return "bad";
    return path;
  }
  if (urlValue) {
    // Copy a pasted URL into our own storage so the site never hotlinks.
    try {
      const u = new URL(urlValue);
      if (u.protocol !== "https:") return "bad";
      const res = await fetch(u, { signal: AbortSignal.timeout(8000) });
      const type = (res.headers.get("content-type") ?? "").split(";")[0] ?? "";
      const ext = TYPES[type];
      const buf = await res.arrayBuffer();
      if (!res.ok || !ext || buf.byteLength > MAX_BYTES) return "bad";
      const path = `${folder}/${randomUUID()}.${ext}`;
      const { error } = await supabase.storage.from("media").upload(path, buf, { contentType: type, cacheControl: "31536000" });
      return error ? "bad" : path;
    } catch {
      return "bad";
    }
  }
  return null;
}

function refresh(tag: "testimonials" | "projects" | "faqs" | "offer" | "fabrics" | "hours" | "seo" | "videos" | "fabricColors") {
  revalidateTag(tag, "max");
  revalidatePath("/admin/", "layout");
}

/* ---------------- Inquiries ---------------- */
export async function updateLead(id: string, status: string, note: string): Promise<Result> {
  const supabase = await guard();
  if (!["New", "Contacted", "Closed"].includes(status)) return { ok: false, error: "Invalid status" };
  const { error } = await supabase.from("leads").update({ status, note: note.slice(0, 2000), seen: true }).eq("id", id);
  if (error) return { ok: false, error: "Couldn't save changes" };
  revalidatePath("/admin/", "layout");
  return { ok: true };
}

export async function deleteLead(id: string): Promise<Result> {
  const supabase = await guard();
  const { error } = await supabase.from("leads").delete().eq("id", id);
  if (error) return { ok: false, error: "Couldn't delete" };
  revalidatePath("/admin/", "layout");
  return { ok: true };
}

export async function deleteLeads(ids: string[]): Promise<Result<{ deleted: number }>> {
  const supabase = await guard();
  const list = [...new Set(ids)].filter((x) => /^[0-9a-f-]{36}$/i.test(x)).slice(0, 500);
  if (!list.length) return { ok: false, error: "Select at least one inquiry" };
  const { data, error } = await supabase.from("leads").delete().in("id", list).select("id");
  if (error) return { ok: false, error: "Couldn't delete the inquiries" };
  revalidatePath("/admin/", "layout");
  return { ok: true, data: { deleted: data?.length ?? 0 } };
}

/* ---------------- Testimonials ---------------- */
export async function saveTestimonial(formData: FormData): Promise<Result> {
  const supabase = await guard();
  const id = clean(formData.get("id"), 64);
  const name = clean(formData.get("name"), 120);
  const comment = clean(formData.get("comment"), 600);
  if (!name || !comment) return { ok: false, error: "Name and comment are required" };
  const consent = bool(formData.get("consent"));
  const rating = Number(formData.get("rating") || 0);
  const monthRaw = clean(formData.get("month"), 3);
  const yearRaw = clean(formData.get("year"), 4);
  const source = ["Google", "Facebook", "Direct"].includes(clean(formData.get("source"), 20)) ? clean(formData.get("source"), 20).toLowerCase() : "google";

  const row: Record<string, unknown> = {
    name,
    comment,
    city: clean(formData.get("city"), 120) || null,
    rating: rating >= 1 && rating <= 5 ? rating : null,
    source,
    consent,
    published: consent && bool(formData.get("visible")),
    show_on_home: bool(formData.get("home")),
    review_month: monthRaw === "" ? null : Number(monthRaw),
    review_year: yearRaw === "" ? null : Number(yearRaw),
  };

  const file = formData.get("file");
  const photo = await storeImage(supabase, "testimonials", file instanceof File ? file : null, clean(formData.get("photoUrl"), 600));
  if (photo === "bad") return { ok: false, error: "The photo couldn't be saved. Use a JPG, PNG or WebP under 4 MB." };
  if (photo) row.avatar_path = photo;
  else if (bool(formData.get("removePhoto"))) row.avatar_path = null;

  const res = id ? await supabase.from("testimonials").update(row).eq("id", id) : await supabase.from("testimonials").insert(row);
  if (res.error) return { ok: false, error: "Couldn't save the testimonial" };
  refresh("testimonials");
  return { ok: true };
}

export async function setTestimonialVisible(id: string, visible: boolean): Promise<Result> {
  const supabase = await guard();
  const { error } = await supabase.from("testimonials").update({ published: visible }).eq("id", id);
  if (error) return { ok: false, error: "Couldn't update. Confirm the client's consent first." };
  refresh("testimonials");
  return { ok: true };
}

export async function deleteTestimonial(id: string): Promise<Result> {
  const supabase = await guard();
  const { data } = await supabase.from("testimonials").select("avatar_path").eq("id", id).maybeSingle();
  const { error } = await supabase.from("testimonials").delete().eq("id", id);
  if (error) return { ok: false, error: "Couldn't delete" };
  if (data?.avatar_path) await supabase.storage.from("media").remove([data.avatar_path]);
  refresh("testimonials");
  return { ok: true };
}

/* ---------------- Projects ---------------- */
export async function saveProject(formData: FormData): Promise<Result> {
  const supabase = await guard();
  const id = clean(formData.get("id"), 64);
  const title = clean(formData.get("title"), 140);
  const city = clean(formData.get("city"), 120);
  const product = clean(formData.get("product"), 80);
  const room = clean(formData.get("room"), 80);
  if (!title || !city || !product || !room) return { ok: false, error: "Title, product, room and city are required" };
  const row: Record<string, unknown> = {
    title,
    city,
    product,
    room,
    county: clean(formData.get("county"), 60) || null,
    description: clean(formData.get("description"), 160),
    caption: clean(formData.get("caption"), 140) || title,
    image_alt: clean(formData.get("alt"), 300),
    featured: bool(formData.get("featured")),
    photo_checked: bool(formData.get("photoChecked")),
  };
  row.published = bool(formData.get("visible")) && row.photo_checked === true;
  const file = formData.get("file");
  const hasFile = file instanceof File && file.size > 0;
  if (!id && !hasFile) return { ok: false, error: "Add a photo" };
  if (!row.image_alt && (hasFile || id)) return { ok: false, error: "Alt text is required" };
  const photo = await storeImage(supabase, "projects", hasFile ? file : null, "");
  if (photo === "bad") return { ok: false, error: "The photo couldn't be saved. Use a JPG, PNG or WebP under 4 MB." };
  if (photo) row.image_path = photo;
  const res = id ? await supabase.from("projects").update(row).eq("id", id) : await supabase.from("projects").insert(row);
  if (res.error) return { ok: false, error: "Couldn't save the project" };
  refresh("projects");
  return { ok: true };
}

export async function setProjectFeatured(id: string, featured: boolean): Promise<Result> {
  const supabase = await guard();
  const { error } = await supabase.from("projects").update({ featured }).eq("id", id);
  if (error) return { ok: false, error: "Couldn't update" };
  refresh("projects");
  return { ok: true };
}

/** Saves the order shown in the admin list: ids from first to last. */
export async function reorderProjects(ids: string[]): Promise<Result> {
  const supabase = await guard();
  const results = await Promise.all(ids.map((id, i) => supabase.from("projects").update({ sort_order: i }).eq("id", id)));
  if (results.some((r) => r.error)) return { ok: false, error: "Couldn't save the order" };
  refresh("projects");
  return { ok: true };
}

export async function setProjectVisible(id: string, visible: boolean): Promise<Result> {
  const supabase = await guard();
  const { error } = await supabase.from("projects").update({ published: visible }).eq("id", id);
  if (error) return { ok: false, error: "Couldn't update" };
  refresh("projects");
  return { ok: true };
}

export async function deleteProject(id: string): Promise<Result> {
  const supabase = await guard();
  const { data } = await supabase.from("projects").select("image_path").eq("id", id).maybeSingle();
  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) return { ok: false, error: "Couldn't delete" };
  if (data?.image_path) await supabase.storage.from("media").remove([data.image_path]);
  refresh("projects");
  return { ok: true };
}

/* ---------------- FAQs ---------------- */
export async function saveFaq(formData: FormData): Promise<Result> {
  const supabase = await guard();
  const id = clean(formData.get("id"), 64);
  const page = clean(formData.get("page"), 200);
  const question = clean(formData.get("question"), 300);
  const answer = clean(formData.get("answer"), 3000);
  if (!FAQ_PAGES.some((p) => p.path === page)) return { ok: false, error: "Choose the page where it appears" };
  if (question.length < 3 || answer.length < 3) return { ok: false, error: "Question and answer are required" };
  const row = { page, question, answer, published: bool(formData.get("visible")) };
  let res;
  if (id) res = await supabase.from("faqs").update(row).eq("id", id);
  else {
    const { data: last } = await supabase.from("faqs").select("sort_order").eq("page", page).order("sort_order", { ascending: false }).limit(1).maybeSingle();
    res = await supabase.from("faqs").insert({ ...row, sort_order: (last?.sort_order ?? 0) + 10 });
  }
  if (res.error) return { ok: false, error: "Couldn't save the question" };
  refresh("faqs");
  return { ok: true };
}

export async function setFaqVisible(id: string, visible: boolean): Promise<Result> {
  const supabase = await guard();
  const { error } = await supabase.from("faqs").update({ published: visible }).eq("id", id);
  if (error) return { ok: false, error: "Couldn't update" };
  refresh("faqs");
  return { ok: true };
}

export async function deleteFaq(id: string): Promise<Result> {
  const supabase = await guard();
  const { error } = await supabase.from("faqs").delete().eq("id", id);
  if (error) return { ok: false, error: "Couldn't delete" };
  refresh("faqs");
  return { ok: true };
}

/* ---------------- Featured offer ---------------- */
export async function saveOffer(formData: FormData): Promise<Result> {
  const supabase = await guard();
  const active = bool(formData.get("active"));
  const title = clean(formData.get("title"), 120);
  const endsRaw = clean(formData.get("endsOn"), 10);
  if (endsRaw && !/^\d{4}-\d{2}-\d{2}$/.test(endsRaw)) return { ok: false, error: "Enter a valid end date" };
  if (active && !title) return { ok: false, error: "Add a title before turning the offer on" };
  const row: Record<string, unknown> = {
    id: "main",
    active,
    eyebrow: clean(formData.get("eyebrow"), 60),
    title,
    badge: clean(formData.get("badge"), 40),
    ends_on: endsRaw || null,
    body: clean(formData.get("body"), 400),
    button_label: clean(formData.get("button"), 40) || "Claim the offer",
    image_alt: clean(formData.get("alt"), 200),
  };
  const file = formData.get("file");
  const photo = await storeImage(supabase, "offer", file instanceof File ? file : null, "");
  if (photo === "bad") return { ok: false, error: "The image couldn't be saved. Use a JPG, PNG or WebP under 4 MB." };
  if (photo) row.image_path = photo;
  else if (bool(formData.get("removeImage"))) row.image_path = null;
  const { error } = await supabase.from("offer").upsert(row);
  if (error) return { ok: false, error: "Couldn't save the offer" };
  refresh("offer");
  return { ok: true };
}

/* ---------------- Roller Shade fabrics ---------------- */
const FABRIC_SLUGS = ["f1", "f3", "f5", "f10", "flt", "bo"];
const meter = (v: FormDataEntryValue | null) => Math.min(5, Math.max(0, Math.round(Number(v) || 0)));

export async function saveFabric(formData: FormData): Promise<Result> {
  const supabase = await guard();
  const slug = clean(formData.get("slug"), 8);
  if (!FABRIC_SLUGS.includes(slug)) return { ok: false, error: "Unknown fabric" };
  const headline = clean(formData.get("headline"), 120);
  const ideal = clean(formData.get("ideal"), 160);
  const description = clean(formData.get("description"), 400);
  if (!headline || !ideal || !description) return { ok: false, error: "Headline, ideal rooms and description are required" };
  const points = String(formData.get("points") ?? "").split("\n").map((l) => l.trim().slice(0, 120)).filter(Boolean).slice(0, 6);
  const row: Record<string, unknown> = {
    slug, headline, ideal, description, points,
    privacy: meter(formData.get("privacy")), view_out: meter(formData.get("viewOut")), light: meter(formData.get("light")),
  };
  const f1 = formData.get("fabricFile");
  const f2 = formData.get("roomFile");
  const a = await storeImage(supabase, "fabrics", f1 instanceof File ? f1 : null, "");
  const b = await storeImage(supabase, "fabrics", f2 instanceof File ? f2 : null, "");
  if (a === "bad" || b === "bad") return { ok: false, error: "An image couldn't be saved. Use a JPG, PNG or WebP under 4 MB." };
  if (a) row.fabric_image_path = a; else if (bool(formData.get("removeFabric"))) row.fabric_image_path = null;
  if (b) row.room_image_path = b; else if (bool(formData.get("removeRoom"))) row.room_image_path = null;
  const { error } = await supabase.from("fabrics").upsert(row);
  if (error) return { ok: false, error: "Couldn't save the fabric" };
  refresh("fabrics");
  return { ok: true };
}

/* ---------------- Fabric colors ---------------- */
export async function saveFabricColor(formData: FormData): Promise<Result> {
  const supabase = await guard();
  const id = clean(formData.get("id"), 40);
  const collection = clean(formData.get("collection"), 20);
  const type = clean(formData.get("type"), 2);
  const name = clean(formData.get("name"), 60);
  const hex = clean(formData.get("hex"), 7).toUpperCase();
  const order = Math.min(999, Math.max(0, Math.round(Number(formData.get("order")) || 0)));
  if (!["Mist", "Breeze", "Haze"].includes(collection)) return { ok: false, error: "Choose a collection" };
  if (!["LF", "BO"].includes(type)) return { ok: false, error: "Choose light filtering or blackout" };
  if (!name) return { ok: false, error: "Enter the fabric name" };
  if (!/^#[0-9A-F]{6}$/.test(hex)) return { ok: false, error: "Enter a color like #D1CEC1" };
  const row: Record<string, unknown> = { collection, type, name, hex, sort_order: order };
  if (id) row.id = id;
  const { error } = await supabase.from("fabric_colors").upsert(row);
  if (error) return { ok: false, error: "Couldn't save the color" };
  refresh("fabricColors");
  return { ok: true };
}

export async function deleteFabricColor(id: string): Promise<Result> {
  const supabase = await guard();
  const { error } = await supabase.from("fabric_colors").delete().eq("id", id);
  if (error) return { ok: false, error: "Couldn't delete the color" };
  refresh("fabricColors");
  return { ok: true };
}

/* ---------------- Business hours ---------------- */
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

export async function saveHours(formData: FormData): Promise<Result> {
  const supabase = await guard();
  const row: Record<string, unknown> = { id: "main" };
  for (const [key, col] of [["weekday", "weekday"], ["saturday", "saturday"], ["sunday", "sunday"]] as const) {
    const open = bool(formData.get(`${key}Open`));
    const o = clean(formData.get(`${key}Opens`), 5);
    const c = clean(formData.get(`${key}Closes`), 5);
    if (!open) { row[`${col}_opens`] = null; row[`${col}_closes`] = null; continue; }
    if (!TIME.test(o) || !TIME.test(c)) return { ok: false, error: "Enter an opening and closing time" };
    if (o >= c) return { ok: false, error: "Closing time must be after opening time" };
    row[`${col}_opens`] = o; row[`${col}_closes`] = c;
  }
  const { error } = await supabase.from("business_hours").upsert(row);
  if (error) return { ok: false, error: "Couldn't save the hours" };
  refresh("hours");
  return { ok: true };
}

/* ---------------- SEO metadata ---------------- */
export async function saveSeo(path: string, title: string, description: string): Promise<Result> {
  const supabase = await guard();
  const route = STATIC_ROUTES.find((r) => r.path === path && r.indexable);
  if (!route) return { ok: false, error: "Unknown page" };
  const t = title.trim().slice(0, 120);
  const d = description.trim().slice(0, 320);
  // Same as the default (or empty) means "no override".
  const tOv = t && t !== route.title ? t : null;
  const dOv = d && d !== route.description ? d : null;
  if (tOv && tOv.length < 3) return { ok: false, error: "The title is too short" };
  if (dOv && dOv.length < 20) return { ok: false, error: "The description is too short" };
  const res = !tOv && !dOv
    ? await supabase.from("seo_pages").delete().eq("path", path)
    : await supabase.from("seo_pages").upsert({ path, title: tOv, description: dOv });
  if (res.error) return { ok: false, error: "Couldn't save" };
  refresh("seo");
  return { ok: true };
}

/* ---------------- Videos ---------------- */
const VIDEO_CATS = ["Installation", "Client story", "Product"];

async function nextFirstOrder(supabase: Awaited<ReturnType<typeof createClient>>) {
  const { data } = await supabase.from("videos").select("sort_order").order("sort_order", { ascending: true }).limit(1);
  return (data?.[0]?.sort_order ?? 0) - 1;
}

/** Reads the channel feed and adds videos we don't have yet, hidden and marked New. */
export async function syncVideos(): Promise<Result<{ added: number }>> {
  const supabase = await guard();
  const feed = await fetchChannelFeed();
  if (!feed) return { ok: false, error: "Couldn't reach YouTube. Try again in a few minutes." };
  const { data: have } = await supabase.from("videos").select("yt_id");
  const known = new Set((have ?? []).map((r) => r.yt_id));
  const fresh = feed.filter((v) => !known.has(v.id));
  const order = await nextFirstOrder(supabase);
  // Newest first, so the newest ends up at the top of the list. Probes run in parallel to stay within the time limit.
  const ordered = [...fresh].reverse();
  const probes = await Promise.all(ordered.map((v) => probeVideo(v.id)));
  const rows = ordered.map((v, i) => ({ yt_id: v.id, title: v.title.slice(0, 200), description: v.description, is_short: probes[i]!.short, duration_seconds: probes[i]!.seconds, published_at: v.published, published: false, is_new: true, sort_order: order - i }));
  if (rows.length) {
    const { error } = await supabase.from("videos").insert(rows);
    if (error) return { ok: false, error: "Couldn't save the new videos" };
  }
  refresh("videos");
  return { ok: true, data: { added: rows.length } };
}

export async function addVideoByLink(link: string): Promise<Result> {
  const supabase = await guard();
  const p = parseYoutubeLink(link);
  if (!p) return { ok: false, error: "That doesn't look like a YouTube link." };
  const { data: dup } = await supabase.from("videos").select("id,deleted").eq("yt_id", p.id).maybeSingle();
  if (dup && !dup.deleted) return { ok: false, error: "This video is already in the list." };
  if (dup) {
    // It was deleted earlier: bring it back, hidden and marked New.
    const { error } = await supabase.from("videos").update({ deleted: false, published: false, is_new: true, sort_order: await nextFirstOrder(supabase) }).eq("id", dup.id);
    if (error) return { ok: false, error: "Couldn't add the video" };
    refresh("videos");
    return { ok: true };
  }
  const title = await fetchTitle(p.id);
  if (!title) return { ok: false, error: "Couldn't find that video on YouTube. Check the link." };
  const probe = await probeVideo(p.id);
  const { error } = await supabase.from("videos").insert({
    yt_id: p.id, title, is_short: p.short || probe.short, duration_seconds: probe.seconds,
    published_at: new Date().toISOString().slice(0, 10), published: false, is_new: true, sort_order: await nextFirstOrder(supabase),
  });
  if (error) return { ok: false, error: "Couldn't add the video" };
  refresh("videos");
  return { ok: true };
}

export async function saveVideo(formData: FormData): Promise<Result> {
  const supabase = await guard();
  const id = clean(formData.get("id"), 64);
  const title = clean(formData.get("title"), 200);
  const category = clean(formData.get("category"), 40);
  const visible = bool(formData.get("visible"));
  if (!id || !title) return { ok: false, error: "Enter a title" };
  if (category && !VIDEO_CATS.includes(category)) return { ok: false, error: "Choose a valid category" };
  if (visible && !category) return { ok: false, error: "Choose a category before showing this video" };
  const { error } = await supabase.from("videos").update({
    title, description: clean(formData.get("description"), 1000), category: category || null,
    product: clean(formData.get("product"), 80) || null, project: clean(formData.get("project"), 200) || null,
    featured: bool(formData.get("featured")), published: visible, is_new: false,
  }).eq("id", id);
  if (error) return { ok: false, error: "Couldn't save" };
  // Display order: move the video to the chosen position and renumber the whole list.
  const order = Number(clean(formData.get("order"), 6));
  if (Number.isInteger(order) && order >= 1) {
    const { data } = await supabase.from("videos").select("id").order("sort_order", { ascending: true }).order("published_at", { ascending: false });
    const ids = (data ?? []).map((r) => r.id).filter((x) => x !== id);
    ids.splice(Math.min(order, ids.length + 1) - 1, 0, id);
    const res = await Promise.all(ids.map((x, i) => supabase.from("videos").update({ sort_order: i }).eq("id", x)));
    if (res.some((r) => r.error)) return { ok: false, error: "Saved, but couldn't update the order" };
  }
  refresh("videos");
  return { ok: true };
}

export async function setVideoVisible(id: string, visible: boolean): Promise<Result> {
  const supabase = await guard();
  if (visible) {
    const { data } = await supabase.from("videos").select("category").eq("id", id).maybeSingle();
    if (!data?.category) return { ok: false, error: "Choose a category first (open the video and edit it)" };
  }
  const { error } = await supabase.from("videos").update({ published: visible, is_new: false }).eq("id", id);
  if (error) return { ok: false, error: "Couldn't update" };
  refresh("videos");
  return { ok: true };
}

/** Takes the video out of the list for good. The row is kept (hidden) so the YouTube sync does not add it back. */
export async function deleteVideo(id: string): Promise<Result> {
  const supabase = await guard();
  const { error } = await supabase.from("videos").update({ deleted: true, published: false, featured: false, is_new: false }).eq("id", id);
  if (error) return { ok: false, error: "Couldn't delete the video" };
  refresh("videos");
  return { ok: true };
}

export async function setVideoFeatured(id: string, featured: boolean): Promise<Result> {
  const supabase = await guard();
  const { error } = await supabase.from("videos").update({ featured }).eq("id", id);
  if (error) return { ok: false, error: "Couldn't update" };
  refresh("videos");
  return { ok: true };
}

export async function markVideoReviewed(id: string): Promise<Result> {
  const supabase = await guard();
  const { error } = await supabase.from("videos").update({ is_new: false }).eq("id", id);
  if (error) return { ok: false, error: "Couldn't update" };
  refresh("videos");
  return { ok: true };
}
