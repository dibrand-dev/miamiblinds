import { createClient } from "@/lib/supabase/server";
import InquiriesClient, { type Lead } from "./InquiriesClient";

export default async function InquiriesPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("leads")
    .select("id,name,phone,email,city,product,message,status,note,created_at")
    .order("created_at", { ascending: false })
    .limit(500);
  return <InquiriesClient leads={(data ?? []) as Lead[]} failed={Boolean(error)} />;
}
