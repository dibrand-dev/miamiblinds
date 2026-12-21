import { PlantationShuttersPage } from "@/components/page/DedicatedPages";
import { findRoute } from "@/config/routes";
import { seoMetadata } from "@/lib/metadata";

const route = findRoute("/plantation-shutters/");

export const generateMetadata = () => seoMetadata(route);

export default function Page() {
  return <PlantationShuttersPage />;
}
