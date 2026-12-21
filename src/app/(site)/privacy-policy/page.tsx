import { findRoute } from "@/config/routes";
import { metadataFor } from "@/lib/metadata";
import { LegalPage } from "@/components/page/LegalPage";

const route = findRoute("/privacy-policy/");

export const metadata = metadataFor(route);

export default function Page() {
  return <LegalPage name="Privacy Policy" />;
}
