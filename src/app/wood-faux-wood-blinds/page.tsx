import { PageShell } from "@/components/PageShell";
import { findRoute } from "@/config/routes";
import { metadataFor } from "@/lib/metadata";

const route = findRoute("/wood-faux-wood-blinds/");

export const metadata = metadataFor(route);

export default function Page() {
  return <PageShell title="Wood and Faux-Wood Blinds in South Florida" />;
}
