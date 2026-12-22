import { getAdmin } from "@/lib/supabase/server";
import AccountClient from "./AccountClient";

export default async function AccountPage() {
  const admin = await getAdmin();
  return <AccountClient email={admin?.email ?? ""} />;
}
