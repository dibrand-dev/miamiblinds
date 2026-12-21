import { findRoute } from "@/config/routes";
import { metadataFor } from "@/lib/metadata";
import { AboutPage } from "@/components/page/AboutPage";

const route = findRoute("/about/");

export const metadata = metadataFor(route);

export default function Page() {
  return <AboutPage />;
}
