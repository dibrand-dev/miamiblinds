import { findRoute } from "@/config/routes";
import { seoMetadata } from "@/lib/metadata";
import { LegalPage } from "@/components/page/LegalPage";

const route = findRoute("/terms-of-use/");

export const generateMetadata = () => seoMetadata(route);

export default function Page() {
  return <LegalPage name="Terms of Use" />;
}
