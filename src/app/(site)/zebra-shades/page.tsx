import { ProductFamilyPage } from "@/components/page/ProductFamilyPage";
import { findRoute } from "@/config/routes";
import { metadataFor } from "@/lib/metadata";

const route = findRoute("/zebra-shades/");

export const metadata = metadataFor(route);

export default function Page() {
  return <ProductFamilyPage name="Zebra Shades" />;
}
