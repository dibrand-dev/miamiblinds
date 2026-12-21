import { WoodBlindsPage } from "@/components/page/DedicatedPages";
import { findRoute } from "@/config/routes";
import { seoMetadata } from "@/lib/metadata";

const route = findRoute("/wood-faux-wood-blinds/");

export const generateMetadata = () => seoMetadata(route);

export default function Page() {
  return <WoodBlindsPage />;
}
