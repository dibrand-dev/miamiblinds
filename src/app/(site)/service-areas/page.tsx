import { findRoute } from "@/config/routes";
import { seoMetadata } from "@/lib/metadata";
import { ServiceAreasPage } from "@/components/page/AreasPages";

const route = findRoute("/service-areas/");

export const generateMetadata = () => seoMetadata(route);

export default function Page() {
  return <ServiceAreasPage />;
}
