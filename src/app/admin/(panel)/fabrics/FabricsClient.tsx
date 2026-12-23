/* eslint-disable @next/next/no-img-element -- admin previews show blob: and storage URLs */
"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/Icon";
import { saveFabric } from "../actions";

export type FabricRow = {
  slug: string; kicker: string; name: string; headline: string; ideal: string; description: string; points: string;
  privacy: number; viewOut: number; light: number; fabricImage: string; roomImage: string; customFabric: boolean; customRoom: boolean;
};
type Draft = FabricRow & { fabricFile: File | null; roomFile: File | null; removeFabric: boolean; removeRoom: boolean };
const WORD = ["None", "Minimal", "Low", "Moderate", "High", "Maximum"];

function Meter({ id, label, value, onChange }: { id: string; label: string; value: number; onChange: (n: number) => void }) {
  return (
    <div className="ilr">
      <span className="ilr-l" id={id}>{label}</span>
      <div role="group" aria-labelledby={id} style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" className={n <= value ? "rb rb-on" : "rb"} aria-pressed={n === value} aria-label={`${label}: ${n} of 5`} onClick={() => onChange(n === value ? n - 1 : n)}>{n <= value ? "●" : "○"}</button>
        ))}
        <span className="sec" style={{ marginLeft: 6 }}>{WORD[value]}</span>
      </div>
    </div>
  );
}

export default function FabricsClient({ items, failed }: { items: FabricRow[]; failed: boolean }) {
  const router = useRouter();
  const [d, setD] = useState<Draft | null>(null);
  const [tried, setTried] = useState(false);
  const [err, setErr] = useState("");
  const [toast, setToast] = useState("");
  const [pending, start] = useTransition();
  const blobs = useRef<string[]>([]);

  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 3200); return () => clearTimeout(t); }, [toast]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape" && d) close(); };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  });

  const patch = (p: Partial<Draft>) => setD((c) => (c ? { ...c, ...p } : c));
  function close() { setD(null); setTried(false); setErr(""); }
  function open(i: FabricRow) { setD({ ...i, fabricFile: null, roomFile: null, removeFabric: false, removeRoom: false }); setTried(false); setErr(""); }
  function pick(kind: "fabric" | "room", f: File | undefined) {
    if (!f) return;
    if (f.size > 4 * 1024 * 1024) { setErr("That photo is over 4 MB. Use a smaller JPG, PNG or WebP."); return; }
    setErr("");
    const url = URL.createObjectURL(f);
    blobs.current.push(url);
    if (kind === "fabric") patch({ fabricFile: f, fabricImage: url, removeFabric: false });
    else patch({ roomFile: f, roomImage: url, removeRoom: false });
  }

  function save() {
    if (!d || pending) return;
    setTried(true);
    if (!d.headline.trim() || !d.ideal.trim() || !d.description.trim()) return;
    const fd = new FormData();
    fd.set("slug", d.slug); fd.set("headline", d.headline); fd.set("ideal", d.ideal); fd.set("description", d.description); fd.set("points", d.points);
    fd.set("privacy", String(d.privacy)); fd.set("viewOut", String(d.viewOut)); fd.set("light", String(d.light));
    fd.set("removeFabric", String(d.removeFabric)); fd.set("removeRoom", String(d.removeRoom));
    if (d.fabricFile) fd.set("fabricFile", d.fabricFile);
    if (d.roomFile) fd.set("roomFile", d.roomFile);
    start(async () => {
      const r = await saveFabric(fd);
      if (!r.ok) return setErr(r.error);
      close();
      setToast("Saved");
      router.refresh();
    });
  }

  const e1 = tried && d && !d.headline.trim();
  const e2 = tried && d && !d.ideal.trim();
  const e3 = tried && d && !d.description.trim();

  return (
    <>
      <div className="pg">
        <div className="hd"><div><h1 className="ad-h1">Roller Shade fabrics</h1><p className="pg-sub">{failed ? "Not available" : `${items.length} fabrics in the Homepage explainer`}</p></div></div>
        <p className="sec" style={{ marginBottom: 16 }}>The six fabrics and their order are fixed. You can edit each fabric&apos;s text, its privacy, view and light levels, and replace its photos.</p>
        {failed && <div className="err-banner" role="alert"><span>Couldn&apos;t load the fabrics</span><button type="button" className="btn btn-soft" onClick={() => router.refresh()}>Retry</button></div>}
        <ul className="il il-v" aria-label="Fabrics">
          {items.map((i) => (
            <li key={i.slug}>
              <div className="tr fr" onClick={() => open(i)}>
                <button type="button" className="tr-m" aria-label={`Edit ${i.name}`}>
                  <span className="tr-l1"><span className="tr-n">{i.name}</span><span className="chip chip-gray chip-s">{i.kicker}</span>{(i.customFabric || i.customRoom) && <span className="chip chip-gray chip-s">Custom photo</span>}</span>
                  <span className="tr-c">{i.headline}</span>
                </button>
                <img src={i.fabricImage} alt="" style={{ width: 64, height: 44, objectFit: "cover", borderRadius: 8 }} />
              </div>
            </li>
          ))}
        </ul>
      </div>

      {d && (
        <>
          <div className="so-scrim" onClick={close} />
          <aside className="so so-w" aria-labelledby="fab-t">
            <div className="so-h">
              <div><h2 className="so-t" id="fab-t">{d.name}</h2><div className="sec">{d.kicker}</div></div>
              <button type="button" className="ico-btn" aria-label="Close" onClick={close}><Icon name="x" size={20} /></button>
            </div>
            <div className="so-b">
              <section aria-labelledby="fb-t">
                <h3 className="cap" id="fb-t">Text</h3>
                <div className="il">
                  <div className={e1 ? "ilr ilr-err" : "ilr"}><label className="ilr-lw"><span className="ilr-l">Headline</span><input className="ilr-in" type="text" maxLength={120} value={d.headline} onChange={(e) => patch({ headline: e.target.value })} aria-required="true" /></label></div>
                  <div className={e2 ? "ilr ilr-err" : "ilr"}><label className="ilr-lw"><span className="ilr-l">Ideal rooms</span><input className="ilr-in" type="text" maxLength={160} value={d.ideal} onChange={(e) => patch({ ideal: e.target.value })} aria-required="true" /></label></div>
                </div>
                <div className={e3 ? "il il-err" : "il"} style={{ marginTop: 12 }}>
                  <label className="vh" htmlFor="fb-desc">Description</label>
                  <textarea id="fb-desc" className="in in-ta" rows={3} maxLength={400} value={d.description} onChange={(e) => patch({ description: e.target.value })} aria-required="true" />
                </div>
                {(e1 || e2 || e3) && <p className="fld-err">Fill in the headline, ideal rooms and description.</p>}
              </section>
              <section aria-labelledby="fb-p">
                <h3 className="cap" id="fb-p">Highlights</h3>
                <div className="il"><label className="vh" htmlFor="fb-pts">Highlights, one per line</label><textarea id="fb-pts" className="in in-ta" rows={5} value={d.points} onChange={(e) => patch({ points: e.target.value })} /></div>
                <p className="sec note-help">One per line, up to six. Only state facts Miami Blinds can stand behind, such as UV percentages.</p>
              </section>
              <section aria-labelledby="fb-m">
                <h3 className="cap" id="fb-m">Levels</h3>
                <div className="il">
                  <Meter id="m-p" label="Privacy" value={d.privacy} onChange={(n) => patch({ privacy: n })} />
                  <Meter id="m-v" label="View out" value={d.viewOut} onChange={(n) => patch({ viewOut: n })} />
                  <Meter id="m-l" label="Natural light" value={d.light} onChange={(n) => patch({ light: n })} />
                </div>
              </section>
              <section aria-labelledby="fb-i">
                <h3 className="cap" id="fb-i">Photos<span className="cap-opt">Optional</span></h3>
                <div className="il">
                  <div className="ilr ph-row">
                    <img src={d.fabricImage} alt="" style={{ width: 72, height: 54, objectFit: "cover", borderRadius: 8 }} />
                    <div className="grow"><div className="row-t">Fabric photo</div><span className="row-s">{d.removeFabric ? "Back to the sample photo after saving." : d.customFabric || d.fabricFile ? "Your photo." : "Sample photo."}</span></div>
                    <input id="fb-f1" className="vh" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => pick("fabric", e.target.files?.[0])} />
                    <label className="btn btn-soft ph-btn" htmlFor="fb-f1">Replace</label>
                    {(d.customFabric || d.fabricFile) && !d.removeFabric && <button type="button" className="btn btn-text" onClick={() => patch({ removeFabric: true, fabricFile: null })}>Use sample</button>}
                  </div>
                  <div className="ilr ph-row">
                    <img src={d.roomImage} alt="" style={{ width: 72, height: 54, objectFit: "cover", borderRadius: 8 }} />
                    <div className="grow"><div className="row-t">Room photo</div><span className="row-s">{d.removeRoom ? "Back to the sample photo after saving." : d.customRoom || d.roomFile ? "Your photo." : "Sample photo."}</span></div>
                    <input id="fb-f2" className="vh" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => pick("room", e.target.files?.[0])} />
                    <label className="btn btn-soft ph-btn" htmlFor="fb-f2">Replace</label>
                    {(d.customRoom || d.roomFile) && !d.removeRoom && <button type="button" className="btn btn-text" onClick={() => patch({ removeRoom: true, roomFile: null })}>Use sample</button>}
                  </div>
                </div>
                <p className="sec note-help">JPG, PNG or WebP under 4 MB. The current photos are samples from the design.</p>
              </section>
              {err && <p className="fld-err" role="alert">{err}</p>}
            </div>
            <div className="so-f">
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
