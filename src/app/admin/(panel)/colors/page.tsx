import { createClient } from "@/lib/supabase/server";
import ColorsClient, { type ColorRow } from "./ColorsClient";

export default async function ColorsPage() {
  // Read through the admin session so changes show immediately, not after the public cache refreshes.
  const supabase = await createClient();
  const { data, error } = await supabase.from("fabric_colors").select("id,collection,name,hex,type,sort_order").order("collection").order("type").order("sort_order");
  const items: ColorRow[] = (data ?? []).map((r) => ({ id: r.id, collection: r.collection, name: r.name, hex: r.hex, type: r.type, order: r.sort_order }));
  return <ColorsClient items={items} failed={Boolean(error)} />;
}
