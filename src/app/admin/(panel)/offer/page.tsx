import { createClient } from "@/lib/supabase/server";
import { mediaUrl } from "@/lib/content";
import OfferClient, { type OfferData } from "./OfferClient";

export default async function OfferPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("offer")
    .select("active,eyebrow,title,badge,ends_on,body,button_label,image_path,image_alt")
    .eq("id", "main")
    .maybeSingle();
  const o: OfferData = {
    active: data?.active ?? false,
    eyebrow: data?.eyebrow ?? "",
    title: data?.title ?? "",
    badge: data?.badge ?? "",
    endsOn: data?.ends_on ?? "",
    body: data?.body ?? "",
    button: data?.button_label ?? "Claim the offer",
    image: mediaUrl(data?.image_path ?? null) ?? "",
    alt: data?.image_alt ?? "",
  };
  return <OfferClient initial={o} failed={Boolean(error)} today={new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date())} />;
}
