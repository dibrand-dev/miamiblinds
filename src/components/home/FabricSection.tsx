import { loadFabrics } from "@/lib/content";
import { FabricExplainerView } from "./FabricExplainer";
import { FabricColors } from "./FabricColors";

export async function FabricExplainer() {
  return (
    <FabricExplainerView fabrics={await loadFabrics()}>
      <FabricColors layout="inline" />
    </FabricExplainerView>
  );
}
