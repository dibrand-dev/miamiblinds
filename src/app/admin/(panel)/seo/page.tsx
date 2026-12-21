import { createClient } from "@/lib/supabase/server";
import { STATIC_ROUTES } from "@/config/routes";
import SeoClient, { type SeoRow } from "./SeoClient";

export default async function SeoPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.from("seo_pages").select("path,title,description");
  const items: SeoRow[] = STATIC_ROUTES.filter((r) => r.indexable).map((r) => {
    const o = data?.find((x) => x.path === r.path);
    return {
      path: r.path, name: r.name, brand: !r.skipTitleTemplate,
      defaultTitle: r.title, defaultDescription: r.description,
      title: o?.title || r.title, description: o?.description || r.description,
      custom: Boolean(o?.title || o?.description),
    };
  });
  return <SeoClient items={items} failed={Boolean(error)} />;
}
