import { MotorizedShadesPage } from "@/components/page/DedicatedPages";
import { findRoute } from "@/config/routes";
import { seoMetadata } from "@/lib/metadata";

const route = findRoute("/motorized-shades/");

export const generateMetadata = () => seoMetadata(route);

export default function Page() {
  return <MotorizedShadesPage />;
}
