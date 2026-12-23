/* eslint-disable @next/next/no-img-element -- YouTube thumbnails */
"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/Icon";
import { addVideoByLink, deleteVideo, markVideoReviewed, saveVideo, setVideoFeatured, setVideoVisible, syncVideos } from "../actions";
import { parseYoutubeLink, thumbUrl, watchUrl } from "@/lib/youtube-shared";

export type Video = {
  id: string; yt: string; title: string; description: string; category: string; product: string; project: string;
  short: boolean; date: string; featured: boolean; visible: boolean; isNew: boolean;
};
type Draft = Video & { order: string };

const CATS = ["Installation", "Client story", "Product"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fmtDate = (iso: string) => { const p = iso.split("-"); return p.length === 3 ? `${MONTHS[+p[1]! - 1]} ${+p[2]!}, ${p[0]}` : ""; };

function Select({ id, value, onChange, options, none = "None" }: { id: string; value: string; onChange: (v: string) => void; options: string[]; none?: string }) {
  return (
    <div className="dsel">
      <span className="sel2">
        <select id={id} className="ilr-sel" value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="">{none}</option>
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <span className="sel-ic"><Icon name="chevron-down" size={16} /></span>
      </span>
    </div>
  );
}

function Thumb({ v, cls = "vth" }: { v: { yt: string; short: boolean }; cls?: string }) {
  return (
    <span className={v.short ? `${cls} ${cls}-s` : cls} aria-hidden="true">
      <img src={thumbUrl(v.yt)} alt="" loading="lazy" />
      {v.short && <span className="badge-s">Short</span>}
    </span>
  );
}

export default function VideosClient({ items, products, projects, failed }: { items: Video[]; products: string[]; projects: string[]; failed: boolean }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [seg, setSeg] = useState("All");
  const [menuId, setMenuId] = useState("");
  const [d, setD] = useState<Draft | null>(null);
  const [adding, setAdding] = useState(false);
  const [link, setLink] = useState("");
  const [tried, setTried] = useState(false);
  const [confirmRemove, setConfirmRemove] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [err, setErr] = useState("");
  const [syncErr, setSyncErr] = useState(false);
  const [toast, setToast] = useState("");
  const [pending, start] = useTransition();
  const [syncing, startSync] = useTransition();

  const visN = items.filter((i) => i.visible).length;
  const featN = items.filter((i) => i.featured && i.visible).length;
  const newN = items.filter((i) => i.isNew).length;
  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return items.filter((i) =>
      (seg === "All" || (seg === "Featured" ? i.featured : seg === "Hidden" ? !i.visible : i.isNew)) &&
      (!s || `${i.title} ${i.category} ${i.product}`.toLowerCase().includes(s)));
  }, [items, q, seg]);

  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 3200); return () => clearTimeout(t); }, [toast]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key !== "Escape") return; if (menuId) setMenuId(""); else if (d || adding) close(); };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  });

  const patch = (p: Partial<Draft>) => setD((cur) => (cur ? { ...cur, ...p } : cur));
  function close() { setD(null); setAdding(false); setLink(""); setTried(false); setConfirmRemove(false); setConfirmDelete(false); setErr(""); }
  function openEdit(v: Video, rm = false, del = false) { setConfirmDelete(del); setAdding(false); setD({ ...v, order: String(items.findIndex((x) => x.id === v.id) + 1) }); setConfirmRemove(rm); setTried(false); setErr(""); setMenuId(""); }
  function openAdd() { setD(null); setAdding(true); setLink(""); setErr(""); }

  function run(fn: () => Promise<{ ok: boolean; error?: string }>, ok?: string) {
    start(async () => {
      const r = await fn();
      if (!r.ok) return setToast(r.error ?? "Couldn't update");
      if (ok) setToast(ok);
      router.refresh();
    });
  }
  const toggleVis = (v: Video) => { setMenuId(""); run(() => setVideoVisible(v.id, !v.visible)); };

  function sync() {
    if (syncing) return;
    setSyncErr(false);
    startSync(async () => {
      const r = await syncVideos();
      if (!r.ok) return setSyncErr(true);
      const n = r.data?.added ?? 0;
      setToast(n ? `Synced, ${n} new video${n === 1 ? "" : "s"}` : "Synced, no new videos");
      router.refresh();
    });
  }

  const errs = d ? {
    title: !d.title.trim(),
    cat: d.visible && !d.category,
    order: !(Number.isInteger(Number(d.order)) && Number(d.order) >= 1 && Number(d.order) <= items.length),
  } : null;

  function save() {
    if (!d || !errs || pending) return;
    setTried(true);
    if (errs.title || errs.cat || errs.order) return;
    const fd = new FormData();
    fd.set("id", d.id); fd.set("title", d.title); fd.set("description", d.description); fd.set("category", d.category);
    fd.set("product", d.product); fd.set("project", d.project); fd.set("featured", String(d.featured)); fd.set("visible", String(d.visible)); fd.set("order", d.order);
    start(async () => {
      const r = await saveVideo(fd);
      if (!r.ok) return setErr(r.error);
      close(); setToast("Saved"); router.refresh();
    });
  }
  function doDelete() {
    if (!d) return;
    start(async () => {
      const r = await deleteVideo(d.id);
      if (!r.ok) return setErr(r.error);
      close(); setToast("Video deleted"); router.refresh();
    });
  }
  function doRemove() {
    if (!d) return;
    start(async () => {
      const r = await setVideoVisible(d.id, false);
      if (!r.ok) return setErr(r.error);
      close(); setToast("Removed from the site"); router.refresh();
    });
  }

  const parsed = link.trim() ? parseYoutubeLink(link) : null;
  const dup = parsed ? items.find((i) => i.yt === parsed.id) : null;
  const linkBad = Boolean(link.trim()) && !parsed;
  function add() {
    if (!parsed || dup || pending) return;
    start(async () => {
      const r = await addVideoByLink(link);
      if (!r.ok) return setErr(r.error);
      close(); setToast("Video added (hidden until you turn it on)"); router.refresh();
    });
  }

  const statusLine = failed ? "Not available" : `${visN} visible · ${featN} featured on Homepage${newN ? ` · ${newN} new` : ""}`;

  return (
    <>
      <div className="pg">
        <div className="hd">
          <div>
            <div className="h1w"><h1 className="ad-h1">Videos</h1>{items.length > 0 && <span className="chip chip-gray" aria-label={`${items.length} videos`}>{items.length}</span>}</div>
            <p className="pg-sub" aria-live="polite">{statusLine}</p>
          </div>
          <div className="hd-a">
            <button type="button" className="btn btn-soft" disabled={syncing} aria-busy={syncing} onClick={sync}>{syncing && <span className="spin spin-d" aria-hidden="true" />}<span>{syncing ? "Syncing…" : "Sync now"}</span></button>
            <button type="button" className="btn btn-primary" disabled={pending} onClick={openAdd}>Add video</button>
          </div>
        </div>
        <p className="sec" style={{ marginBottom: 16 }}>Videos come from the YouTube channel. New ones arrive hidden and without a category: open each one, choose a category and turn on Visible on site. Editing a title here never changes it on YouTube.</p>
        {syncErr && <div className="err-banner" role="alert"><span>Couldn&apos;t reach YouTube. Try again in a few minutes.</span><button type="button" className="btn btn-soft" onClick={sync}>Try again</button></div>}
        {failed && <div className="err-banner" role="alert"><span>Couldn&apos;t load the videos</span><button type="button" className="btn btn-soft" onClick={() => router.refresh()}>Retry</button></div>}
        {items.length > 0 && (
          <div className="tools" role="search">
            <div className="search">
              <label className="vh" htmlFor="vid-q">Search videos by title, category or product</label>
              <span className="search-ic"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg></span>
              <input id="vid-q" className="in" type="search" placeholder="Search by title, category or product" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <div className="seg" role="group" aria-label="Filter videos">
              {["All", "Featured", "Hidden", "New"].map((l) => <button key={l} type="button" className={l === seg ? "seg-b seg-on" : "seg-b"} aria-pressed={l === seg} onClick={() => setSeg(l)}>{l}</button>)}
            </div>
          </div>
        )}
        {rows.length > 0 && (
          <>
            <div className="sec count" aria-live="polite">{seg === "All" && !q.trim() ? "Order on the site follows this list. Change it with Display order when you edit a video." : `Showing ${rows.length} of ${items.length}`}</div>
            <ul className="il il-v" aria-label="Videos">
              {rows.map((i) => {
                const menuOpen = menuId === i.id;
                const meta = [i.date && fmtDate(i.date), i.short ? "Short" : "", i.product].filter(Boolean).join(" · ");
                return (
                  <li key={i.id}>
                    <div className={i.visible ? "vr" : "vr vr-off"} onClick={() => openEdit(i)}>
                      <Thumb v={i} />
                      <button type="button" className="pr-m" id={`vrm-${i.id}`} aria-label={`Edit video ${i.title}`}>
                        <span className="pr-t">{i.title}</span>
                        <span className="pr-tags">
                          {i.isNew && <span className="newd"><i aria-hidden="true" />New<span className="vh">, not reviewed yet</span></span>}
                          <span className={i.category ? "chip chip-gray chip-s" : "chip chip-amber chip-s"}>{i.category || "No category"}</span>
                          {!i.visible && <span className="chip chip-amber chip-s">Hidden</span>}
                        </span>
                        <span className="sec pr-meta">{meta}</span>
                      </button>
                      <div className="pr-act" onClick={(e) => e.stopPropagation()}>
                        <div className="pr-sw">
                          <span className="tr-swl">Featured on Homepage</span>
                          <button type="button" className={i.featured ? "star star-on" : "star"} aria-pressed={i.featured} aria-label={`${i.featured ? "Remove" : "Feature"} ${i.title} on the Homepage`} disabled={pending} onClick={() => run(() => setVideoFeatured(i.id, !i.featured))}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill={i.featured ? "currentColor" : "none"} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                          </button>
                        </div>
                        <div className="pr-sw">
                          <span className="tr-swl">Visible on site</span>
                          <button type="button" role="switch" className={i.visible ? "sw sw-on" : "sw"} aria-checked={i.visible} aria-label={`Show ${i.title} on the site`} disabled={pending} onClick={() => toggleVis(i)}><span className="sw-k" /></button>
                        </div>
                      </div>
                      <div className="tr-mw" onClick={(e) => e.stopPropagation()}>
                        <button type="button" className="ico-btn" aria-haspopup="menu" aria-expanded={menuOpen} aria-label={`More actions for ${i.title}`} onClick={() => setMenuId(menuOpen ? "" : i.id)}>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" /></svg>
                        </button>
                        {menuOpen && (
                          <>
                            <div className="menu-scrim" onClick={() => setMenuId("")} />
                            <div className="menu tm" role="menu" aria-label={`More actions for ${i.title}`}>
                              <button type="button" role="menuitem" className="menu-i" onClick={() => openEdit(i)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" /><path d="m15 5 4 4" /></svg>Edit</button>
                              <button type="button" role="menuitem" className="menu-i" onClick={() => toggleVis(i)}><Icon name={i.visible ? "eye-off" : "eye"} size={18} />{i.visible ? "Hide from site" : "Show on site"}</button>
                              {i.isNew && <button type="button" role="menuitem" className="menu-i" onClick={() => { setMenuId(""); run(() => markVideoReviewed(i.id)); }}><Icon name="check" size={18} />Mark as reviewed</button>}
                              {i.visible && <button type="button" role="menuitem" className="menu-i menu-d" onClick={() => openEdit(i, true)}><Icon name="x" size={18} />Remove from site</button>}
                              <button type="button" role="menuitem" className="menu-i menu-d" onClick={() => openEdit(i, false, true)}><Icon name="trash" size={18} />Delete video</button>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </>
        )}
        {items.length > 0 && rows.length === 0 && (
          <div className="il empty-s">
            <span className="empty-ic"><Icon name="youtube" size={24} /></span>
            <div className="row-t">No videos match your filters</div>
            <div className="sec">Try a different search or show all.</div>
            <button type="button" className="btn btn-soft" onClick={() => { setQ(""); setSeg("All"); }}>Clear filters</button>
          </div>
        )}
        {items.length === 0 && !failed && (
          <div className="il empty-s">
            <span className="empty-ic"><Icon name="youtube" size={24} /></span>
            <div className="row-t">No videos yet</div>
            <div className="sec">Sync with the YouTube channel or add a video with its link.</div>
            <button type="button" className="btn btn-primary" disabled={syncing} onClick={sync}>Sync now</button>
          </div>
        )}
      </div>

      {d && errs && (
        <>
          <div className="so-scrim" onClick={close} />
          <aside className="so so-w" aria-labelledby="vso-t">
            <div className="so-h">
              <div><h2 className="so-t" id="vso-t">Edit video</h2><div className="sec">{d.date ? `Published ${fmtDate(d.date)}` : " "}</div></div>
              <button type="button" className="ico-btn" id="vso-close" aria-label="Close" onClick={close}><Icon name="x" size={20} /></button>
            </div>
            <div className="so-b" id="vso-body">
              <section aria-labelledby="vv-p">
                <h3 className="cap" id="vv-p">Video</h3>
                <div className="vpv-w"><div className={d.short ? "vpv vpv-s" : "vpv"} role="img" aria-label={`Thumbnail of ${d.title}`}><img src={thumbUrl(d.yt)} alt="" />{d.short && <span className="badge-s">Short</span>}</div></div>
                <div className="vpv-a"><a className="btn btn-soft" href={watchUrl(d.yt, d.short)} target="_blank" rel="noopener noreferrer">Watch on YouTube</a></div>
              </section>
              <section aria-labelledby="vv-d">
                <h3 className="cap" id="vv-d">Details</h3>
                <div className="il">
                  <div className={tried && errs.title ? "ilr ilr-err" : "ilr"}>
                    <label className="ilr-lw"><span className="ilr-l">Title</span><input id="v-title" className="ilr-in" type="text" autoComplete="off" placeholder="Required" maxLength={200} value={d.title} onChange={(e) => patch({ title: e.target.value })} aria-required="true" aria-invalid={tried && errs.title} /></label>
                  </div>
                </div>
                {tried && errs.title && <p className="fld-err">Enter a title.</p>}
                <p className="sec note-help">Filled in from YouTube. Changing it here doesn&apos;t change it on YouTube.</p>
                <h4 className="cap sub-cap" id="vv-ds">Description<span className="cap-opt">Optional</span></h4>
                <div className="il"><textarea id="v-desc" className="in in-ta" rows={4} maxLength={1000} placeholder="A short line about this video." value={d.description} onChange={(e) => patch({ description: e.target.value })} aria-labelledby="vv-ds" /></div>
                <h4 className="cap sub-cap">Where it belongs</h4>
                <div className="il">
                  <div className={tried && errs.cat ? "ilr ilr-err" : "ilr"}><label className="ilr-l" htmlFor="v-cat">Category</label><Select id="v-cat" value={d.category} onChange={(v) => patch({ category: v })} options={CATS} /></div>
                  <div className="ilr"><label className="ilr-l" htmlFor="v-prod">Related product</label><Select id="v-prod" value={d.product} onChange={(v) => patch({ product: v })} options={products} /></div>
                  <div className="ilr"><label className="ilr-l" htmlFor="v-proj">Related project</label><Select id="v-proj" value={d.project} onChange={(v) => patch({ project: v })} options={projects} /></div>
                </div>
                {tried && errs.cat && <p className="fld-err">Choose a category before showing this video.</p>}
                <p className="sec note-help">Related product and project are optional.</p>
              </section>
              <section aria-labelledby="vv-v">
                <h3 className="cap" id="vv-v">Visibility</h3>
                <div className="il">
                  <div className="ilr swrow">
                    <div className="grow"><div className="row-t" id="v-l-feat">Featured on Homepage</div><span className="row-s">{d.featured ? "Can appear in the Homepage video section while it is visible." : "Not in the Homepage video section."}</span></div>
                    <button type="button" role="switch" className={d.featured ? "sw sw-on" : "sw"} aria-checked={d.featured} aria-labelledby="v-l-feat" onClick={() => patch({ featured: !d.featured })}><span className="sw-k" /></button>
                  </div>
                  <div className="ilr swrow">
                    <div className="grow"><div className="row-t" id="v-l-vis">Visible on site</div><span className="row-s">{d.visible ? "Shown to visitors." : "Hidden from visitors."}</span></div>
                    <button type="button" role="switch" className={d.visible ? "sw sw-on" : "sw"} aria-checked={d.visible} aria-labelledby="v-l-vis" onClick={() => patch({ visible: !d.visible })}><span className="sw-k" /></button>
                  </div>
                  <div className={tried && errs.order ? "ilr ilr-err" : "ilr"}>
                    <label className="ilr-lw"><span className="ilr-l">Display order</span><input id="v-order" className="ilr-in" type="number" min={1} max={items.length} inputMode="numeric" value={d.order} onChange={(e) => patch({ order: e.target.value })} aria-invalid={tried && errs.order} /></label>
                  </div>
                </div>
                {tried && errs.order ? <p className="fld-err">Enter a number from 1 to {items.length}.</p> : <p className="sec note-help">1 shows first. There are {items.length} videos.</p>}
              </section>
              {err && <p className="fld-err" role="alert">{err}</p>}
            </div>
            <div className="so-f">
              {confirmDelete ? (
                <div className="confirm" role="alert">
                  <div className="row-t">Delete this video?</div>
                  <p className="sec">It will be removed from this list and from the website. It stays on YouTube. You can add it back later with its link.</p>
                  <div className="confirm-a"><button type="button" className="btn btn-soft" onClick={close}>Cancel</button><button type="button" className="btn btn-danger" disabled={pending} onClick={doDelete}>Delete video</button></div>
                </div>
              ) : !confirmRemove ? (
                <>
                  {d.visible && <button type="button" className="btn btn-del" onClick={() => setConfirmRemove(true)}>Remove from site</button>}
                  <span className="grow" />
                  <button type="button" className="btn btn-soft" onClick={close}>Cancel</button>
                  <button type="button" className="btn btn-primary" disabled={pending} aria-busy={pending} onClick={save}>{pending && <span className="spin" aria-hidden="true" />}<span>{pending ? "Saving…" : "Save"}</span></button>
                </>
              ) : (
                <div className="confirm" role="alert">
                  <div className="row-t">Remove this video from the site?</div>
                  <p className="sec">It will be hidden from the website. It stays on YouTube, and you can show it again any time.</p>
                  <div className="confirm-a"><button type="button" className="btn btn-soft" onClick={() => setConfirmRemove(false)}>Cancel</button><button type="button" className="btn btn-danger" disabled={pending} onClick={doRemove}>Remove from site</button></div>
                </div>
              )}
            </div>
          </aside>
        </>
      )}

      {adding && (
        <>
          <div className="so-scrim" onClick={close} />
          <aside className="so so-w" aria-labelledby="vad-t">
            <div className="so-h">
              <div><h2 className="so-t" id="vad-t">Add video</h2><div className="sec">It is added as Hidden until you turn on Visible on site.</div></div>
              <button type="button" className="ico-btn" id="vad-close" aria-label="Close" onClick={close}><Icon name="x" size={20} /></button>
            </div>
            <div className="so-b">
              <section aria-labelledby="va-l">
                <h3 className="cap" id="va-l">YouTube link</h3>
                <div className={linkBad || dup ? "il il-err" : "il"}>
                  <div className="ilr"><label className="ilr-lw"><span className="ilr-l">YouTube link</span><input id="a-link" className="ilr-in" type="text" inputMode="url" autoComplete="off" autoCapitalize="none" spellCheck={false} placeholder="Paste a link" value={link} onChange={(e) => { setLink(e.target.value); setErr(""); }} aria-invalid={linkBad || Boolean(dup)} /></label></div>
                </div>
                {linkBad && <p className="fld-err" role="alert">That doesn&apos;t look like a YouTube link.</p>}
                {dup && <p className="fld-err" role="alert">This video is already in the list: {dup.title}</p>}
                {!linkBad && !dup && <p className="sec note-help">Watch links, youtu.be links and /shorts/ links work.</p>}
                {parsed && !dup && (
                  <div className="vcard" aria-live="polite">
                    <Thumb v={{ yt: parsed.id, short: parsed.short }} />
                    <div className="grow"><div className="vcard-t">Ready to add</div><div className="sec">{parsed.short ? "YouTube Short" : "Video"}. Title and thumbnail come from YouTube.</div></div>
                  </div>
                )}
                {err && <p className="fld-err" role="alert">{err}</p>}
              </section>
            </div>
            <div className="so-f">
              <span className="grow" />
              <button type="button" className="btn btn-soft" onClick={close}>Cancel</button>
              <button type="button" className="btn btn-primary" disabled={!parsed || Boolean(dup) || pending} aria-busy={pending} onClick={add}>{pending && <span className="spin" aria-hidden="true" />}<span>Add video</span></button>
            </div>
          </aside>
        </>
      )}
      {toast && <div className="toast-w" role="status"><div className="toast">{toast}</div></div>}
    </>
  );
}
