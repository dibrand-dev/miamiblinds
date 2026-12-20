import { PageShell } from "@/components/PageShell";
import { findRoute } from "@/config/routes";
import { metadataFor } from "@/lib/metadata";

const route = findRoute("/sliding-fabric-panels/");

export const metadata = metadataFor(route);

export default function Page() {
  return <PageShell title="Sliding Fabric Panels in South Florida" />;
}
