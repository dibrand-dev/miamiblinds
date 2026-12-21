import { createClient } from "@/lib/supabase/server";
import { SUPABASE_URL } from "@/lib/supabase/env";
import TestimonialsClient, { type Testimonial } from "./TestimonialsClient";

type Row = {
  id: string; name: string; city: string | null; comment: string; rating: number | null; avatar_path: string | null;
  source: string; consent: boolean; published: boolean; show_on_home: boolean; review_month: number | null; review_year: number | null;
};

export default async function TestimonialsPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("testimonials")
    .select("id,name,city,comment,rating,avatar_path,source,consent,published,show_on_home,review_month,review_year")
    .order("created_at", { ascending: false });
  const items: Testimonial[] = ((data ?? []) as Row[]).map((r) => ({
    id: r.id, name: r.name, city: r.city ?? "", comment: r.comment, rating: r.rating ?? 0,
    photo: r.avatar_path ? (r.avatar_path.startsWith("https://") ? r.avatar_path : `${SUPABASE_URL}/storage/v1/object/public/media/${r.avatar_path}`) : "",
    source: r.source.charAt(0).toUpperCase() + r.source.slice(1),
    consent: r.consent, visible: r.published, home: r.show_on_home, month: r.review_month, year: r.review_year,
  }));
  return <TestimonialsClient items={items} failed={Boolean(error)} />;
}
