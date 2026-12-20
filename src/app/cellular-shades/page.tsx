import { PageShell } from "@/components/PageShell";
import { findRoute } from "@/config/routes";
import { metadataFor } from "@/lib/metadata";

const route = findRoute("/cellular-shades/");

export const metadata = metadataFor(route);

export default function Page() {
  return <PageShell title="Cellular Shades in South Florida" />;
}
