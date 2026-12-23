import { loadFabricColorGroups } from "@/lib/content";
import c from "./FabricColors.module.css";

/** "Our most requested colors": swatches from the admin, shared by the Homepage explainer (inline) and the Roller Shades page (section). */
export async function FabricColors({ layout = "section" }: { layout?: "section" | "inline" }) {
  const groups = await loadFabricColorGroups();
  if (!groups.length) return null;
  const section = layout === "section";
  return (
    <div id="colors" role="group" aria-labelledby="clr-h" data-reveal="1" className={section ? c.rootSection : c.root}>
      <div className={section ? c.innerSection : c.inner}>
        <h3 id="clr-h" className={c.h}>Our most requested colors</h3>
        <p className={c.lead}>
          Light filtering and blackout fabrics in the Breeze, Haze and Mist collections. Final colors may vary slightly, so we bring samples to your free in-home consultation.
        </p>
        <div className={c.groups}>
          {groups.map((g) => (
            <div key={`${g.collection}-${g.type}`}>
              <h4 className={c.gh}>
                {g.collection}
                <span>{g.type}</span>
              </h4>
              <ul className={c.list}>
                {g.items.map((s) => (
                  <li key={`${s.name}-${s.hex}`} className={c.item}>
                    <span aria-hidden="true" className={c.chip} style={{ background: s.hex }} />
                    <span className={c.name}>{s.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
