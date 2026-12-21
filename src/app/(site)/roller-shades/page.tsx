import { RollerShadesPage } from "@/components/page/DedicatedPages";
import { findRoute } from "@/config/routes";
import { seoMetadata } from "@/lib/metadata";

const route = findRoute("/roller-shades/");

export const generateMetadata = () => seoMetadata(route);

export default function Page() {
  return <RollerShadesPage />;
}
