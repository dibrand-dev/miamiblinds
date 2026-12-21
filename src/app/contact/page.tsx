import { findRoute } from "@/config/routes";
import { metadataFor } from "@/lib/metadata";
import { ContactPage } from "@/components/page/ContactPage";

const route = findRoute("/contact/");

export const metadata = metadataFor(route);

export default function Page() {
  return <ContactPage />;
}
