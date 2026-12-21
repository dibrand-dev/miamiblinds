import { WoodBlindsPage } from "@/components/page/DedicatedPages";
import { findRoute } from "@/config/routes";
import { metadataFor } from "@/lib/metadata";

const route = findRoute("/wood-faux-wood-blinds/");

export const metadata = metadataFor(route);

export default function Page() {
  return <WoodBlindsPage />;
}
