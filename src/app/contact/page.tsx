import { PageShell } from "@/components/PageShell";
import { findRoute } from "@/config/routes";
import { metadataFor } from "@/lib/metadata";

const route = findRoute("/contact/");

export const metadata = metadataFor(route);

export default function Page() {
  return <PageShell title="Contact and Free Consultation" />;
}
