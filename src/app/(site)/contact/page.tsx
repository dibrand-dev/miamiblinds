import { findRoute } from "@/config/routes";
import { seoMetadata } from "@/lib/metadata";
import { ContactPage } from "@/components/page/ContactPage";

const route = findRoute("/contact/");

export const generateMetadata = () => seoMetadata(route);

export default function Page() {
  return <ContactPage />;
}
