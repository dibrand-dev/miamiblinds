import { redirect } from "next/navigation";
import { createClient, getAdmin } from "@/lib/supabase/server";
import { SUPABASE_CONFIGURED } from "@/lib/supabase/env";
import AdminShell from "./AdminShell";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  if (!SUPABASE_CONFIGURED) redirect("/admin/login/");
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login/");
  const supabase = await createClient();
  const { count } = await supabase.from("leads").select("id", { count: "exact", head: true }).eq("status", "New");
  return (
    <AdminShell email={admin.email} newCount={count ?? 0}>
      {children}
    </AdminShell>
  );
}
