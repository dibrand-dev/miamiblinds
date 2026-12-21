import { ProductFamilyPage } from "@/components/page/ProductFamilyPage";
import { findRoute } from "@/config/routes";
import { seoMetadata } from "@/lib/metadata";

const route = findRoute("/sliding-fabric-panels/");

export const generateMetadata = () => seoMetadata(route);

export default function Page() {
  return <ProductFamilyPage name="Sliding Fabric Panels" />;
}
