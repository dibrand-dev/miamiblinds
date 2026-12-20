import { PlantationShuttersPage } from "@/components/page/DedicatedPages";
import { findRoute } from "@/config/routes";
import { metadataFor } from "@/lib/metadata";

const route = findRoute("/plantation-shutters/");

export const metadata = metadataFor(route);

export default function Page() {
  return <PlantationShuttersPage />;
}
