"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/Icon";
import { deleteFabricColor, saveFabricColor } from "../actions";

export type ColorRow = { id: string; collection: string; name: string; hex: string; type: string; order: number };
type Draft = { id: string; collection: string; name: string; hex: string; type: string; order: string };
const EMPTY: Draft = { id: "", collection: "Mist", name: "", hex: "#D1CEC1", type: "LF", order: "1" };
const HEX = /^#[0-9a-f]{6}$/i;

export default function ColorsClient({ items, failed }: { items: ColorRow[]; failed: boolean }) {
  const router = useRouter();
  const [d, setD] = useState<Draft | null>(null);
  const [tried, setTried] = useState(false);
  const [err, setErr] = useState("");
  const [toast, setToast] = useState("");
  const [pending, start] = useTransition();

  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 3200); return () => clearTimeout(t); }, [toast]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape" && d) close(); };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  });

  const patch = (p: Partial<Draft>) => setD((c) => (c ? { ...c, ...p } : c));
  function close() { setD(null); setTried(false); setErr(""); }
  function edit(i: ColorRow) { setD({ id: i.id, collection: i.collection, name: i.name, hex: i.hex, type: i.type, order: String(i.order) }); setTried(false); setErr(""); }

  function save() {
    if (!d || pending) return;
    setTried(true);
    if (!d.name.trim() || !HEX.test(d.hex)) return;
    const fd = new FormData();
    for (const [k, v] of Object.entries(d)) fd.set(k, v);
    start(async () => {
      const r = await saveFabricColor(fd);
      if (!r.ok) return setErr(r.error);
      close();
      setToast("Saved");
      router.refresh();
    });
  }
  function remove() {
    if (!d?.id || pending) return;
    start(async () => {
      const r = await deleteFabricColor(d.id);
      if (!r.ok) return setErr(r.error);
      close();
      setToast("Deleted");
      router.refresh();
    });
  }

  const nameErr = tried && d && !d.name.trim();
  const hexErr = tried && d && !HEX.test(d.hex);

  return (
    <>
      <div className="pg">
        <div className="hd">
          <div><h1 className="ad-h1">Fabric colors</h1><p className="pg-sub">{failed ? "Not available" : `${items.length} colors in "Our most requested colors"`}</p></div>
          <button type="button" className="btn btn-primary" onClick={() => { setD({ ...EMPTY }); setTried(false); setErr(""); }}>Add color</button>
        </div>
        <p className="sec" style={{ marginBottom: 16 }}>The color squares shown on the Homepage and the Roller Shades page, grouped by collection (Mist, Breeze, Haze) and type. A group with no colors is not shown.</p>
        {failed && <div className="err-banner" role="alert"><span>Couldn&apos;t load the colors</span><button type="button" className="btn btn-soft" onClick={() => router.refresh()}>Retry</button></div>}
        <ul className="il il-v" aria-label="Fabric colors">
          {items.map((i) => (
            <li key={i.id}>
              <div className="tr fr" onClick={() => edit(i)}>
                <button type="button" className="tr-m" aria-label={`Edit ${i.collection} ${i.name}`}>
                  <span className="tr-l1"><span className="tr-n">{i.name}</span><span className="chip chip-gray chip-s">{i.collection}</span><span className="chip chip-gray chip-s">{i.type === "BO" ? "Blackout" : "Light filtering"}</span></span>
                  <span className="tr-c">{i.hex.toUpperCase()}</span>
                </button>
                <span aria-hidden="true" style={{ width: 44, height: 44, borderRadius: 8, background: i.hex, boxShadow: "0 0 0 1px #d6d6d6" }} />
              </div>
            </li>
          ))}
        </ul>
      </div>

      {d && (
        <>
          <div className="so-scrim" onClick={close} />
          <aside className="so so-w" aria-labelledby="col-t">
            <div className="so-h">
              <div><h2 className="so-t" id="col-t">{d.id ? "Edit color" : "Add color"}</h2></div>
              <button type="button" className="ico-btn" aria-label="Close" onClick={close}><Icon name="x" size={20} /></button>
            </div>
            <div className="so-b">
              <section>
                <div className="il">
                  <div className="ilr"><label className="ilr-lw"><span className="ilr-l">Collection</span>
                    <select className="ilr-sel" value={d.collection} onChange={(e) => patch({ collection: e.target.value })}>
                      <option>Mist</option><option>Breeze</option><option>Haze</option>
                    </select></label></div>
                  <div className="ilr"><label className="ilr-lw"><span className="ilr-l">Type</span>
                    <select className="ilr-sel" value={d.type} onChange={(e) => patch({ type: e.target.value })}>
                      <option value="LF">Light filtering</option><option value="BO">Blackout</option>
                    </select></label></div>
                  <div className={nameErr ? "ilr ilr-err" : "ilr"}><label className="ilr-lw"><span className="ilr-l">Fabric name</span><input className="ilr-in" type="text" maxLength={60} value={d.name} onChange={(e) => patch({ name: e.target.value })} aria-required="true" /></label></div>
                  <div className={hexErr ? "ilr ilr-err" : "ilr"}><label className="ilr-lw"><span className="ilr-l">Color</span>
                    <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <input type="color" aria-label="Pick a color" value={HEX.test(d.hex) ? d.hex : "#cccccc"} onChange={(e) => patch({ hex: e.target.value.toUpperCase() })} style={{ width: 40, height: 32, padding: 0, border: 0, background: "none" }} />
                      <input className="ilr-in" type="text" maxLength={7} value={d.hex} onChange={(e) => patch({ hex: e.target.value })} aria-required="true" />
                    </span></label></div>
                  <div className="ilr"><label className="ilr-lw"><span className="ilr-l">Order</span><input className="ilr-in" type="number" min={0} max={999} value={d.order} onChange={(e) => patch({ order: e.target.value })} /></label></div>
                </div>
                {(nameErr || hexErr) && <p className="fld-err">Enter the fabric name and a color like #D1CEC1.</p>}
                <p className="sec note-help">The order applies inside each collection and type. The color is approximate; check it against the real fabric sample.</p>
              </section>
              {err && <p className="fld-err" role="alert">{err}</p>}
            </div>
            <div className="so-f">
              {d.id && <button type="button" className="btn btn-text" disabled={pending} onClick={remove}>Delete</button>}
              <span className="grow" />
              <button type="button" className="btn btn-soft" onClick={close}>Cancel</button>
              <button type="button" className="btn btn-primary" disabled={pending} aria-busy={pending} onClick={save}>{pending && <span className="spin" aria-hidden="true" />}<span>{pending ? "Saving…" : "Save"}</span></button>
            </div>
          </aside>
        </>
      )}
      {toast && <div className="toast-w" role="status"><div className="toast">{toast}</div></div>}
    </>
  );
}
