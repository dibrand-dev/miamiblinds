import { RollerShadesPage } from "@/components/page/DedicatedPages";
import { findRoute } from "@/config/routes";
import { metadataFor } from "@/lib/metadata";

const route = findRoute("/roller-shades/");

export const metadata = metadataFor(route);

export default function Page() {
  return <RollerShadesPage />;
}
