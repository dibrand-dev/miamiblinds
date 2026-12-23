import { unstable_cache } from "next/cache";
import { createClient } from "@supabase/supabase-js";
import { PROJECTS, type Project } from "@/content/projects";
import { FABRICS } from "@/content/sample-home";
import { HOURS } from "@/config/site";
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL, SUPABASE_CONFIGURED } from "@/lib/supabase/env";

/** Public reads use the publishable key: RLS only returns rows marked published. */
function anon() {
  return createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
}

/** Absolute https URLs and site-relative paths ("/images/...") are used as they are; anything else is a Supabase Storage path. */
export const mediaUrl = (path: string | null) =>
  path?.startsWith("https://") || path?.startsWith("/") ? path : path ? `${SUPABASE_URL}/storage/v1/object/public/media/${path}` : null;

export type PublicTestimonial = { name: string; quote: string; photo: string | null; source: string; city: string | null };

export const getTestimonials = unstable_cache(
  async (): Promise<PublicTestimonial[]> => {
    if (!SUPABASE_CONFIGURED) return [];
    const { data, error } = await anon()
      .from("testimonials")
      .select("name,comment,avatar_path,source,city")
      .eq("published", true)
      .eq("show_on_home", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (error || !data) return [];
    return data.map((r) => ({
      name: r.name,
      quote: r.comment,
      photo: mediaUrl(r.avatar_path),
      source: r.source.charAt(0).toUpperCase() + r.source.slice(1),
      city: r.city,
    }));
  },
  ["public-testimonials"],
  { tags: ["testimonials"], revalidate: 3600 },
);

export type PublicProject = {
  img: null;
  imgUrl: string | null;
  room: string;
  product: string;
  city: string;
  ratio: string;
  caption: string;
  short: string;
  text: string;
  alt: string;
  featured: boolean;
};

export const getProjects = unstable_cache(
  async (): Promise<PublicProject[]> => {
    if (!SUPABASE_CONFIGURED) return [];
    const { data, error } = await anon()
      .from("projects")
      .select("title,room,product,city,description,caption,image_path,image_alt,ratio,featured")
      .eq("published", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (error || !data) return [];
    return data.map((r) => ({
      img: null,
      imgUrl: mediaUrl(r.image_path),
      room: r.room,
      product: r.product,
      city: r.city,
      ratio: r.ratio || "4 / 3",
      caption: r.description || r.caption || r.title,
      short: r.title,
      text: r.description || "",
      alt: r.image_alt || `${r.product} in ${r.city}`,
      featured: r.featured,
    }));
  },
  ["public-projects"],
  { tags: ["projects"], revalidate: 3600 },
);

/** Published projects from the admin. While none exist, the sample projects are used (site is noindex then). */
export async function loadProjects(): Promise<Project[]> {
  const real = await getProjects();
  return real.length > 0 ? real : PROJECTS;
}

/** Real published projects of one product (no sample fallback). Featured first, then the admin order. */
export async function loadProjectsFor(product: string): Promise<PublicProject[]> {
  const list = (await getProjects()).filter((p) => p.product === product);
  return [...list.filter((p) => p.featured), ...list.filter((p) => !p.featured)];
}

export type PublicFaq = { page: string; q: string; a: string };

export const getFaqs = unstable_cache(
  async (): Promise<PublicFaq[]> => {
    if (!SUPABASE_CONFIGURED) return [];
    const { data, error } = await anon()
      .from("faqs")
      .select("page,question,answer")
      .eq("published", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });
    if (error || !data) return [];
    return data.map((r) => ({ page: r.page, q: r.question, a: r.answer }));
  },
  ["public-faqs"],
  { tags: ["faqs"], revalidate: 3600 },
);

export type PublicOffer = { eyebrow: string; title: string; badge: string; endsOn: string | null; body: string; button: string; image: string | null; alt: string };

const todayET = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date());

export const getOffer = unstable_cache(
  async (): Promise<PublicOffer | null> => {
    if (!SUPABASE_CONFIGURED) return null;
    const { data, error } = await anon()
      .from("offer")
      .select("eyebrow,title,badge,ends_on,body,button_label,image_path,image_alt")
      .eq("id", "main")
      .eq("active", true)
      .maybeSingle();
    if (error || !data || !data.title.trim()) return null;
    return { eyebrow: data.eyebrow, title: data.title, badge: data.badge, endsOn: data.ends_on, body: data.body, button: data.button_label, image: mediaUrl(data.image_path), alt: data.image_alt };
  },
  ["public-offer"],
  { tags: ["offer"], revalidate: 3600 },
);

/** The active offer, or null when it is off or its end date has passed (Miami time). */
export async function loadOffer(): Promise<PublicOffer | null> {
  const o = await getOffer();
  if (!o) return null;
  return o.endsOn && o.endsOn < todayET() ? null : o;
}

export type Fabric = {
  slug: string; kicker: string; name: string; full: string; headline: string; ideal: string; desc: string; points: string[];
  p: number; v: number; l: number; img: string; room: string; imgUrl: string | null; roomUrl: string | null;
};

export const getFabricRows = unstable_cache(
  async () => {
    if (!SUPABASE_CONFIGURED) return [];
    const { data, error } = await anon().from("fabrics").select("slug,headline,ideal,description,points,privacy,view_out,light,fabric_image_path,room_image_path");
    return error || !data ? [] : data;
  },
  ["public-fabrics"],
  { tags: ["fabrics"], revalidate: 3600 },
);

/** The six fabrics: names and order are fixed in code; text, meters and photos come from the admin when set. */
export async function loadFabrics(): Promise<Fabric[]> {
  const rows = await getFabricRows();
  return FABRICS.map((f) => {
    const r = rows.find((x) => x.slug === f.img);
    return {
      slug: f.img, kicker: f.kicker, name: f.name, full: f.full, img: f.img, room: f.room,
      headline: r?.headline || f.headline, ideal: r?.ideal || f.ideal, desc: r?.description || f.desc,
      points: r?.points?.length ? r.points : [...f.points],
      p: r?.privacy ?? f.p, v: r?.view_out ?? f.v, l: r?.light ?? f.l,
      imgUrl: mediaUrl(r?.fabric_image_path ?? null), roomUrl: mediaUrl(r?.room_image_path ?? null),
    };
  });
}

export type FabricColor = { collection: string; name: string; hex: string; type: "LF" | "BO"; order: number };

export const getFabricColorRows = unstable_cache(
  async () => {
    if (!SUPABASE_CONFIGURED) return [];
    const { data, error } = await anon().from("fabric_colors").select("collection,name,hex,type,sort_order").order("sort_order", { ascending: true });
    return error || !data ? [] : data;
  },
  ["public-fabric-colors"],
  { tags: ["fabricColors"], revalidate: 3600 },
);

const COLOR_COLLECTIONS = ["Mist", "Breeze", "Haze"];
const COLOR_TYPES = { LF: "Light filtering", BO: "Blackout" } as const;

/** Swatch groups by collection and type, in a fixed collection order. Empty groups and invalid colors are dropped. */
export async function loadFabricColorGroups(): Promise<{ collection: string; type: string; items: FabricColor[] }[]> {
  const rows = await getFabricColorRows();
  const groups: { collection: string; type: string; items: FabricColor[] }[] = [];
  for (const c of COLOR_COLLECTIONS) {
    for (const t of ["LF", "BO"] as const) {
      const items = rows
        .filter((r) => r.collection === c && r.type === t && /^#[0-9a-f]{6}$/i.test(r.hex) && r.name.trim() !== "")
        .map((r) => ({ collection: r.collection, name: r.name.trim(), hex: r.hex, type: t, order: r.sort_order }));
      if (items.length) groups.push({ collection: c, type: COLOR_TYPES[t], items });
    }
  }
  return groups;
}

export type HoursRow = { label: string; opens: string | null; closes: string | null };

/** "09:00:00" -> "9:00 AM" */
export function to12h(t: string): string {
  const [h = "0", m = "00"] = t.split(":");
  const hh = Number(h);
  return `${hh % 12 === 0 ? 12 : hh % 12}:${m.slice(0, 2)} ${hh >= 12 ? "PM" : "AM"}`;
}

export const getHoursRow = unstable_cache(
  async () => {
    if (!SUPABASE_CONFIGURED) return null;
    const { data, error } = await anon().from("business_hours").select("weekday_opens,weekday_closes,saturday_opens,saturday_closes,sunday_opens,sunday_closes").eq("id", "main").maybeSingle();
    return error ? null : data;
  },
  ["public-hours"],
  { tags: ["hours"], revalidate: 3600 },
);

/** Business hours from the admin; falls back to src/config/site.ts if the database is not reachable. */
export async function loadHours(): Promise<HoursRow[]> {
  const r = await getHoursRow();
  if (!r) return HOURS.map((h) => ({ label: h.label, opens: h.opens, closes: h.closes }));
  const row = (label: string, o: string | null, c: string | null): HoursRow => ({ label, opens: o && c ? to12h(o) : null, closes: o && c ? to12h(c) : null });
  return [row("Monday to Friday", r.weekday_opens, r.weekday_closes), row("Saturday", r.saturday_opens, r.saturday_closes), row("Sunday", r.sunday_opens, r.sunday_closes)];
}

export const getSeoRows = unstable_cache(
  async () => {
    if (!SUPABASE_CONFIGURED) return [];
    const { data, error } = await anon().from("seo_pages").select("path,title,description");
    return error || !data ? [] : data;
  },
  ["public-seo"],
  { tags: ["seo"], revalidate: 3600 },
);

export type PublicVideo = {
  id: string; title: string; description: string; category: string; product: string | null; project: string | null;
  short: boolean; seconds: number | null; date: string | null; featured: boolean;
};

/** Visible videos in the order set in the admin. */
export const getVideos = unstable_cache(
  async (): Promise<PublicVideo[]> => {
    if (!SUPABASE_CONFIGURED) return [];
    const { data, error } = await anon()
      .from("videos")
      .select("yt_id,title,description,category,product,project,is_short,duration_seconds,published_at,featured")
      .eq("published", true)
      .order("sort_order", { ascending: true })
      .order("published_at", { ascending: false });
    if (error || !data) return [];
    return data.map((r) => ({
      id: r.yt_id, title: r.title, description: r.description ?? "", category: r.category ?? "", product: r.product, project: r.project,
      short: r.is_short, seconds: r.duration_seconds, date: r.published_at, featured: r.featured,
    }));
  },
  ["public-videos"],
  { tags: ["videos"], revalidate: 3600 },
);
