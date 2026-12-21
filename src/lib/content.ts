import { unstable_cache } from "next/cache";
import { createClient } from "@supabase/supabase-js";
import { PROJECTS, type Project } from "@/content/projects";
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL, SUPABASE_CONFIGURED } from "@/lib/supabase/env";

/** Public reads use the publishable key: RLS only returns rows marked published. */
function anon() {
  return createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
}

const mediaUrl = (path: string | null) => (path?.startsWith("https://") ? path : path ? `${SUPABASE_URL}/storage/v1/object/public/media/${path}` : null);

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
