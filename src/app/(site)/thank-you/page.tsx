import { findRoute } from "@/config/routes";
import { seoMetadata } from "@/lib/metadata";
import { ThankYouPage } from "@/components/page/ThankYouPage";

const route = findRoute("/thank-you/");

export const generateMetadata = () => seoMetadata(route);

export default function Page() {
  return <ThankYouPage />;
}
