/* eslint-disable @next/next/no-img-element -- admin preview shows blob: and storage URLs */
"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { saveOffer } from "../actions";

export type OfferData = { active: boolean; eyebrow: string; title: string; badge: string; endsOn: string; body: string; button: string; image: string; alt: string };

export default function OfferClient({ initial, failed, today }: { initial: OfferData; failed: boolean; today: string }) {
  const router = useRouter();
  const [o, setO] = useState<OfferData>(initial);
  const [file, setFile] = useState<File | null>(null);
  const [removeImage, setRemoveImage] = useState(false);
  const [err, setErr] = useState("");
  const [toast, setToast] = useState("");
  const [pending, start] = useTransition();
  const blobRef = useRef("");

  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 3200); return () => clearTimeout(t); }, [toast]);
  const set = (p: Partial<OfferData>) => setO((c) => ({ ...c, ...p }));

  const expired = Boolean(o.endsOn) && o.endsOn < today;
  const status = !o.active ? "Off. Not shown on the site." : expired ? "On, but the end date has passed, so it is hidden." : "On. Shown on the Homepage.";

  function onFile(f: File | undefined) {
    if (!f) return;
    if (f.size > 4 * 1024 * 1024) { setErr("That photo is over 4 MB. Use a smaller JPG, PNG or WebP."); return; }
    if (blobRef.current) URL.revokeObjectURL(blobRef.current);
    blobRef.current = URL.createObjectURL(f);
    setFile(f); setRemoveImage(false); set({ image: blobRef.current });
  }

  function save() {
    if (pending) return;
    if (o.active && !o.title.trim()) return setErr("Add a title before turning the offer on.");
    setErr("");
    const fd = new FormData();
    fd.set("active", String(o.active)); fd.set("eyebrow", o.eyebrow); fd.set("title", o.title); fd.set("badge", o.badge);
    fd.set("endsOn", o.endsOn); fd.set("body", o.body); fd.set("button", o.button); fd.set("alt", o.alt);
    fd.set("removeImage", String(removeImage));
    if (file) fd.set("file", file);
    start(async () => {
      const r = await saveOffer(fd);
      if (!r.ok) return setErr(r.error);
      setFile(null);
      setToast("Saved");
      router.refresh();
    });
  }

  return (
    <>
      <div className="pg">
        <div className="hd">
          <div>
            <h1 className="ad-h1">Featured offer</h1>
            <p className="pg-sub" aria-live="polite">{failed ? "Not available" : status}</p>
          </div>
          <div className="hd-a">
            <button type="button" className="btn btn-primary" disabled={pending} aria-busy={pending} onClick={save}>{pending && <span className="spin" aria-hidden="true" />}<span>{pending ? "Saving…" : "Save"}</span></button>
          </div>
        </div>
        <p className="sec" style={{ marginBottom: 16 }}>The offer appears between the trust bar and the collections on the Homepage. Only publish a discount or a date that Miami Blinds has confirmed.</p>
        {failed && <div className="err-banner" role="alert"><span>Couldn&apos;t load the offer</span><button type="button" className="btn btn-soft" onClick={() => router.refresh()}>Retry</button></div>}

        <section aria-labelledby="o-v" style={{ marginBottom: 24 }}>
          <h3 className="cap" id="o-v">Visibility</h3>
          <div className="il">
            <div className="ilr swrow">
              <div className="grow"><div className="row-t" id="o-vis">Show the offer on the site</div><span className="row-s">{o.active ? "It hides itself after the end date." : "Turn on when you are ready to publish."}</span></div>
              <button type="button" role="switch" className={o.active ? "sw sw-on" : "sw"} aria-checked={o.active} aria-labelledby="o-vis" onClick={() => set({ active: !o.active })}><span className="sw-k" /></button>
            </div>
          </div>
        </section>

        <section aria-labelledby="o-t" style={{ marginBottom: 24 }}>
          <h3 className="cap" id="o-t">Content</h3>
          <div className="il">
            <div className="ilr"><label className="ilr-lw"><span className="ilr-l">Small label</span><input className="ilr-in" type="text" maxLength={60} placeholder="Optional, e.g. Limited time" value={o.eyebrow} onChange={(e) => set({ eyebrow: e.target.value })} /></label></div>
            <div className="ilr"><label className="ilr-lw"><span className="ilr-l">Title</span><input className="ilr-in" type="text" maxLength={120} placeholder="Required" value={o.title} onChange={(e) => set({ title: e.target.value })} aria-required="true" /></label></div>
            <div className="ilr"><label className="ilr-lw"><span className="ilr-l">Highlight</span><input className="ilr-in" type="text" maxLength={40} placeholder="Optional, e.g. 20% off" value={o.badge} onChange={(e) => set({ badge: e.target.value })} /></label></div>
            <div className="ilr"><label className="ilr-lw"><span className="ilr-l">Last day</span><input className="ilr-in" type="date" value={o.endsOn} onChange={(e) => set({ endsOn: e.target.value })} aria-describedby="o-end-h" /></label>{o.endsOn && <button type="button" className="btn btn-text" onClick={() => set({ endsOn: "" })}>Clear</button>}</div>
            <div className="ilr"><label className="ilr-lw"><span className="ilr-l">Button text</span><input className="ilr-in" type="text" maxLength={40} value={o.button} onChange={(e) => set({ button: e.target.value })} /></label></div>
          </div>
          <p className="sec note-help" id="o-end-h">The site shows &ldquo;Through&rdquo; plus this date, and hides the offer the day after it. Leave it empty for no end date.</p>
        </section>

        <section aria-labelledby="o-d" style={{ marginBottom: 24 }}>
          <h3 className="cap" id="o-d">Description</h3>
          <div className="il">
            <label className="vh" htmlFor="o-body">Description</label>
            <textarea id="o-body" className="in in-ta" rows={4} maxLength={400} placeholder="One or two sentences." value={o.body} onChange={(e) => set({ body: e.target.value })} />
          </div>
          <div className="fld-row"><span className="sec cnt-c">{o.body.length} / 400</span></div>
        </section>

        <section aria-labelledby="o-i" style={{ marginBottom: 24 }}>
          <h3 className="cap" id="o-i">Image<span className="cap-opt">Optional</span></h3>
          <div className="il">
            <div className="ilr ph-row">
              {o.image && !removeImage ? <img src={o.image} alt="" style={{ width: 96, height: 64, objectFit: "cover", borderRadius: 8 }} /> : null}
              <div className="grow"><div className="row-t">{o.image && !removeImage ? file?.name || "Current image" : "Default image"}</div><span className="row-s">{o.image && !removeImage ? "Shown next to the offer." : "The standard motorized shades photo is used."}</span></div>
              <input id="o-file" className="vh" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => onFile(e.target.files?.[0])} />
              <label className="btn btn-soft ph-btn" htmlFor="o-file">{o.image && !removeImage ? "Replace image" : "Upload image"}</label>
              {o.image && !removeImage && <button type="button" className="btn btn-text" onClick={() => { setFile(null); setRemoveImage(true); set({ image: "" }); }}>Remove</button>}
            </div>
            <div className="ilr"><label className="ilr-lw"><span className="ilr-l">Image description</span><input className="ilr-in" type="text" maxLength={200} placeholder="Describe what the photo shows" value={o.alt} onChange={(e) => set({ alt: e.target.value })} /></label></div>
          </div>
          <p className="sec note-help">Use a JPG, PNG or WebP under 4 MB. The description is read by screen readers and search engines.</p>
        </section>

        {err && <p className="fld-err" role="alert">{err}</p>}
      </div>
      {toast && <div className="toast-w" role="status"><div className="toast">{toast}</div></div>}
    </>
  );
}
