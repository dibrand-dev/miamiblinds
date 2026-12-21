import { findRoute } from "@/config/routes";
import { metadataFor } from "@/lib/metadata";
import { ServiceAreasPage } from "@/components/page/AreasPages";

const route = findRoute("/service-areas/");

export const metadata = metadataFor(route);

export default function Page() {
  return <ServiceAreasPage />;
}
