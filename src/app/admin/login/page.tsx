import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/supabase/server";
import { SUPABASE_CONFIGURED } from "@/lib/supabase/env";
import LoginForm from "./LoginForm";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  if (SUPABASE_CONFIGURED && (await getAdmin())) redirect("/admin/");
  return <LoginForm />;
}
