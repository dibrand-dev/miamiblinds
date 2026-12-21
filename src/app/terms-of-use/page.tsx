import { findRoute } from "@/config/routes";
import { metadataFor } from "@/lib/metadata";
import { LegalPage } from "@/components/page/LegalPage";

const route = findRoute("/terms-of-use/");

export const metadata = metadataFor(route);

export default function Page() {
  return <LegalPage name="Terms of Use" />;
}
