import { createClient } from "@/lib/supabase/server";
import { EMAIL, LOCATION, PHONE_DISPLAY, SOCIAL, WHATSAPP_URL } from "@/config/site";
import { AREAS } from "@/content/areas";
import ContactClient, { type HoursData } from "./ContactClient";

const hm = (t: string | null | undefined) => (t ? t.slice(0, 5) : "");

export default async function ContactAdminPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.from("business_hours").select("*").eq("id", "main").maybeSingle();
  const hours: HoursData = {
    weekday: { open: Boolean(data?.weekday_opens), opens: hm(data?.weekday_opens) || "09:00", closes: hm(data?.weekday_closes) || "19:00" },
    saturday: { open: Boolean(data?.saturday_opens), opens: hm(data?.saturday_opens) || "09:00", closes: hm(data?.saturday_closes) || "12:00" },
    sunday: { open: Boolean(data?.sunday_opens), opens: hm(data?.sunday_opens) || "10:00", closes: hm(data?.sunday_closes) || "14:00" },
  };
  const fixed = [
    { label: "Phone", value: PHONE_DISPLAY },
    { label: "WhatsApp", value: WHATSAPP_URL.replace("https://", "") },
    { label: "Email", value: EMAIL },
    { label: "Location", value: LOCATION },
    { label: "Instagram", value: SOCIAL.instagram.replace("https://www.", "") },
    { label: "Facebook", value: SOCIAL.facebook.replace("https://www.", "") },
    { label: "TikTok", value: SOCIAL.tiktok.replace("https://www.", "") },
    { label: "YouTube", value: SOCIAL.youtube.replace("https://www.", "") },
  ];
  const areas = AREAS.map((a) => ({ name: a.full, cities: a.cities.join(", ") }));
  return <ContactClient initial={hours} failed={Boolean(error)} fixed={fixed} areas={areas} />;
}
