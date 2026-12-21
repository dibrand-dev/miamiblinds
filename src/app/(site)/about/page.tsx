import { findRoute } from "@/config/routes";
import { seoMetadata } from "@/lib/metadata";
import { AboutPage } from "@/components/page/AboutPage";

const route = findRoute("/about/");

export const generateMetadata = () => seoMetadata(route);

export default function Page() {
  return <AboutPage />;
}
