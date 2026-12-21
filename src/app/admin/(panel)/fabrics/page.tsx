import { createClient } from "@/lib/supabase/server";
import { loadFabrics, mediaUrl } from "@/lib/content";
import FabricsClient, { type FabricRow } from "./FabricsClient";

export default async function FabricsPage() {
  // Read through the admin session so changes show immediately, not after the public cache refreshes.
  const supabase = await createClient();
  const { error } = await supabase.from("fabrics").select("slug").limit(1);
  const base = await loadFabrics();
  const { data } = await supabase.from("fabrics").select("slug,headline,ideal,description,points,privacy,view_out,light,fabric_image_path,room_image_path");
  const items: FabricRow[] = base.map((f) => {
    const r = data?.find((x) => x.slug === f.slug);
    return {
      slug: f.slug, kicker: f.kicker, name: f.full,
      headline: r?.headline ?? f.headline, ideal: r?.ideal ?? f.ideal, description: r?.description ?? f.desc,
      points: (r?.points?.length ? r.points : f.points).join("\n"),
      privacy: r?.privacy ?? f.p, viewOut: r?.view_out ?? f.v, light: r?.light ?? f.l,
      fabricImage: mediaUrl(r?.fabric_image_path ?? null) ?? `/images/sample/${f.img}.png`,
      roomImage: mediaUrl(r?.room_image_path ?? null) ?? `/images/sample/${f.room}.png`,
      customFabric: Boolean(r?.fabric_image_path), customRoom: Boolean(r?.room_image_path),
    };
  });
  return <FabricsClient items={items} failed={Boolean(error)} />;
}
