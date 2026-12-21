import { ProductsHub } from "@/components/page/ProductsHub";
import { findRoute } from "@/config/routes";
import { seoMetadata } from "@/lib/metadata";

const route = findRoute("/products/");

export const generateMetadata = () => seoMetadata(route);

export default function Page() {
  return <ProductsHub />;
}
