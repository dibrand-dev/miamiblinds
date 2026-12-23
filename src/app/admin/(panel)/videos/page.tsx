import { createClient } from "@/lib/supabase/server";
import VideosClient, { type Video } from "./VideosClient";
import { PRODUCT_FILTERS } from "@/content/projects";

type Row = {
  id: string; yt_id: string; title: string; description: string; category: string | null; product: string | null; project: string | null;
  is_short: boolean; published_at: string | null; featured: boolean; published: boolean; is_new: boolean;
};

export default async function VideosPage() {
  const supabase = await createClient();
  const [v, p] = await Promise.all([
    supabase.from("videos").select("id,yt_id,title,description,category,product,project,is_short,published_at,featured,published,is_new").eq("deleted", false).order("sort_order", { ascending: true }).order("published_at", { ascending: false }),
    supabase.from("projects").select("title").order("title", { ascending: true }),
  ]);
  const items: Video[] = ((v.data ?? []) as Row[]).map((r) => ({
    id: r.id, yt: r.yt_id, title: r.title, description: r.description, category: r.category ?? "", product: r.product ?? "", project: r.project ?? "",
    short: r.is_short, date: r.published_at ?? "", featured: r.featured, visible: r.published, isNew: r.is_new,
  }));
  const products = PRODUCT_FILTERS.filter((f) => f.slug !== "all").map((f) => f.label);
  const projects = (p.data ?? []).map((r) => r.title as string);
  return <VideosClient items={items} products={products} projects={projects} failed={Boolean(v.error)} />;
}
