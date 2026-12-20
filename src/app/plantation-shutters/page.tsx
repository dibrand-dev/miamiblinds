import { PageShell } from "@/components/PageShell";
import { findRoute } from "@/config/routes";
import { metadataFor } from "@/lib/metadata";

const route = findRoute("/plantation-shutters/");

export const metadata = metadataFor(route);

export default function Page() {
  return <PageShell title="Plantation Shutters in South Florida" />;
}
