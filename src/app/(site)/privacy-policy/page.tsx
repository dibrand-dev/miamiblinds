import { findRoute } from "@/config/routes";
import { seoMetadata } from "@/lib/metadata";
import { LegalPage } from "@/components/page/LegalPage";

const route = findRoute("/privacy-policy/");

export const generateMetadata = () => seoMetadata(route);

export default function Page() {
  return <LegalPage name="Privacy Policy" />;
}
