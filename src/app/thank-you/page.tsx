import { findRoute } from "@/config/routes";
import { metadataFor } from "@/lib/metadata";
import { ThankYouPage } from "@/components/page/ThankYouPage";

const route = findRoute("/thank-you/");

export const metadata = metadataFor(route);

export default function Page() {
  return <ThankYouPage />;
}
