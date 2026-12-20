import { PageShell } from "@/components/PageShell";
import { findRoute } from "@/config/routes";
import { metadataFor } from "@/lib/metadata";

const route = findRoute("/motorized-shades/");

export const metadata = metadataFor(route);

export default function Page() {
  return <PageShell title="Motorized Shades in South Florida" />;
}
