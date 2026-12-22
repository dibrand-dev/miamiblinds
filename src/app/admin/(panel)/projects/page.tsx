import { createClient } from "@/lib/supabase/server";
import { SUPABASE_URL } from "@/lib/supabase/env";
import ProjectsClient, { type Project } from "./ProjectsClient";

type Row = {
  id: string; title: string; product: string; room: string; city: string; county: string | null; description: string;
  image_path: string | null; image_alt: string; published: boolean; featured: boolean; photo_checked: boolean;
};

export default async function ProjectsPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("projects")
    .select("id,title,product,room,city,county,description,image_path,image_alt,published,featured,photo_checked")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  const items: Project[] = ((data ?? []) as Row[]).map((r) => ({
    id: r.id, title: r.title, product: r.product, room: r.room, city: r.city, county: r.county ?? "", description: r.description,
    photo: r.image_path ? (r.image_path.startsWith("https://") ? r.image_path : `${SUPABASE_URL}/storage/v1/object/public/media/${r.image_path}`) : "",
    alt: r.image_alt, visible: r.published, featured: r.featured, checked: r.photo_checked,
  }));
  return <ProjectsClient items={items} failed={Boolean(error)} />;
}
