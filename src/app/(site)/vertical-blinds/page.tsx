import { ProductFamilyPage } from "@/components/page/ProductFamilyPage";
import { findRoute } from "@/config/routes";
import { seoMetadata } from "@/lib/metadata";

const route = findRoute("/vertical-blinds/");

export const generateMetadata = () => seoMetadata(route);

export default function Page() {
  return <ProductFamilyPage name="Vertical Blinds" />;
}
