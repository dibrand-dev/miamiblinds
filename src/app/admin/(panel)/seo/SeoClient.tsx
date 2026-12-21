"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/Icon";
import { saveSeo } from "../actions";

export type SeoRow = { path: string; name: string; brand: boolean; defaultTitle: string; defaultDescription: string; title: string; description: string; custom: boolean };
const BRAND = " | Miami Blinds";
const TITLE_MAX = 60;
const DESC_MIN = 70;
const DESC_MAX = 160;

const tone = (n: number, lo: number, hi: number) => (n === 0 ? "sec" : n < lo || n > hi ? "fld-err" : "sec");

export default function SeoClient({ items, failed }: { items: SeoRow[]; failed: boolean }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [d, setD] = useState<SeoRow | null>(null);
  const [err, setErr] = useState("");
  const [toast, setToast] = useState("");
  const [pending, start] = useTransition();

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return items.filter((i) => !s || `${i.name} ${i.path} ${i.title} ${i.description}`.toLowerCase().includes(s));
  }, [items, q]);
  const customN = items.filter((i) => i.custom).length;

  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 3200); return () => clearTimeout(t); }, [toast]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape" && d) close(); };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  });

  const patch = (p: Partial<SeoRow>) => setD((c) => (c ? { ...c, ...p } : c));
  function close() { setD(null); setErr(""); }

  function persist(path: string, title: string, description: string, msg: string) {
    start(async () => {
      const r = await saveSeo(path, title, description);
      if (!r.ok) return setErr(r.error);
      close();
      setToast(msg);
      router.refresh();
    });
  }
  function save() {
    if (!d || pending) return;
    if (d.title.trim().length < 3 || d.description.trim().length < 20) return setErr("Write a title (3+ characters) and a description (20+ characters).");
    persist(d.path, d.title, d.description, "Saved");
  }
  function reset() { if (d && !pending) persist(d.path, d.defaultTitle, d.defaultDescription, "Back to the default text"); }

  const shownTitle = d ? (d.brand ? d.title.trim() + BRAND : d.title.trim()) : "";

  return (
    <>
      <div className="pg">
        <div className="hd"><div><h1 className="ad-h1">SEO metadata</h1><p className="pg-sub" aria-live="polite">{failed ? "Not available" : `${items.length} pages · ${customN} edited`}</p></div></div>
        <p className="sec" style={{ marginBottom: 16 }}>The title and description Google shows for each page. Each one should be unique, describe the page in plain words and mention the area (South Florida, Miami-Dade, Broward, Palm Beach).</p>
        {failed && <div className="err-banner" role="alert"><span>Couldn&apos;t load the saved text</span><button type="button" className="btn btn-soft" onClick={() => router.refresh()}>Retry</button></div>}
        <div className="tools" role="search">
          <div className="search">
            <label className="vh" htmlFor="seo-q">Search pages</label>
            <span className="search-ic"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg></span>
            <input id="seo-q" className="in" type="search" placeholder="Search by page or text" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
        </div>
        <ul className="il il-v" aria-label="Pages">
          {rows.map((i) => (
            <li key={i.path}>
              <div className="tr fr" onClick={() => { setD({ ...i }); setErr(""); }}>
                <button type="button" className="tr-m" aria-label={`Edit the search text for ${i.name}`}>
                  <span className="tr-l1"><span className="tr-n">{i.name}</span><span className="chip chip-gray chip-s">{i.path}</span>{i.custom && <span className="chip chip-gray chip-s">Edited</span>}</span>
                  <span className="tr-c">{i.title}</span>
                </button>
              </div>
            </li>
          ))}
        </ul>
        {rows.length === 0 && <div className="il empty-s"><div className="row-t">No pages match</div><button type="button" className="btn btn-soft" onClick={() => setQ("")}>Clear search</button></div>}
      </div>

      {d && (
        <>
          <div className="so-scrim" onClick={close} />
          <aside className="so so-w" aria-labelledby="seo-t">
            <div className="so-h">
              <div><h2 className="so-t" id="seo-t">{d.name}</h2><div className="sec">{d.path}</div></div>
              <button type="button" className="ico-btn" aria-label="Close" onClick={close}><Icon name="x" size={20} /></button>
            </div>
            <div className="so-b">
              <section aria-labelledby="s-pv">
                <h3 className="cap" id="s-pv">How it looks on Google</h3>
                <div className="il" style={{ padding: 16 }}>
                  <div className="sec" style={{ marginBottom: 4 }}>miamiblindsonline.com{d.path === "/" ? "" : ` › ${d.path.replace(/^\/|\/$/g, "").split("/").join(" › ")}`}</div>
                  <div style={{ fontSize: 19, color: "#1a0dab", lineHeight: 1.3, overflowWrap: "anywhere" }}>{shownTitle || "Page title"}</div>
                  <div className="sec" style={{ marginTop: 4, color: "#4d5156" }}>{d.description.trim() || "Page description."}</div>
                </div>
              </section>
              <section aria-labelledby="s-t">
                <h3 className="cap" id="s-t">Title<span className="cap-req">Required</span></h3>
                <div className="il"><label className="vh" htmlFor="seo-title">Title</label><input id="seo-title" className="in" type="text" maxLength={120} value={d.title} onChange={(e) => patch({ title: e.target.value })} /></div>
                <div className="fld-row"><span className="sec">{d.brand ? "“| Miami Blinds” is added at the end." : "This title already includes the brand."}</span><span className={`${tone(shownTitle.length, 30, TITLE_MAX)} cnt-c`}>{shownTitle.length} / {TITLE_MAX}</span></div>
              </section>
              <section aria-labelledby="s-d">
                <h3 className="cap" id="s-d">Description<span className="cap-req">Required</span></h3>
                <div className="il"><label className="vh" htmlFor="seo-desc">Description</label><textarea id="seo-desc" className="in in-ta" rows={4} maxLength={320} value={d.description} onChange={(e) => patch({ description: e.target.value })} /></div>
                <div className="fld-row"><span className="sec">Aim for {DESC_MIN} to {DESC_MAX} characters.</span><span className={`${tone(d.description.trim().length, DESC_MIN, DESC_MAX)} cnt-c`}>{d.description.trim().length} / {DESC_MAX}</span></div>
              </section>
              {err && <p className="fld-err" role="alert">{err}</p>}
            </div>
            <div className="so-f">
              {d.custom && <button type="button" className="btn btn-del" disabled={pending} onClick={reset}>Back to default</button>}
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
