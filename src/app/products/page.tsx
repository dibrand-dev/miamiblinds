import { ProductsHub } from "@/components/page/ProductsHub";
import { findRoute } from "@/config/routes";
import { metadataFor } from "@/lib/metadata";

const route = findRoute("/products/");

export const metadata = metadataFor(route);

export default function Page() {
  return <ProductsHub />;
}
