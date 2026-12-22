import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/supabase/server";
import { SUPABASE_CONFIGURED } from "@/lib/supabase/env";
import ForgotForm from "./ForgotForm";

export const dynamic = "force-dynamic";

export default async function ForgotPage() {
  if (SUPABASE_CONFIGURED && (await getAdmin())) redirect("/admin/account/");
  return <ForgotForm />;
}
