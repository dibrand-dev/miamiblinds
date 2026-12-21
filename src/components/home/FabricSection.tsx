import { loadFabrics } from "@/lib/content";
import { FabricExplainerView } from "./FabricExplainer";

export async function FabricExplainer() {
  return <FabricExplainerView fabrics={await loadFabrics()} />;
}
