/* eslint-disable @next/next/no-img-element -- admin previews show blob: and storage URLs */
"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/Icon";
import { deleteTestimonial, saveTestimonial, setTestimonialVisible } from "../actions";

export type Testimonial = {
  id: string; name: string; city: string; comment: string; rating: number; photo: string; source: string;
  consent: boolean; visible: boolean; home: boolean; month: number | null; year: number | null;
};
type Draft = Testimonial & { file: File | null; fileName: string; removePhoto: boolean; photoUrl: string };

const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const YEARS = Array.from({ length: 9 }, (_, i) => new Date().getFullYear() - i);
const SOURCES = ["Google", "Facebook", "Direct"];
const MAXC = 600;
const initialsOf = (n: string) => n.trim().split(/\s+/).slice(0, 2).map((p) => p[0] ?? "").join("").toUpperCase() || "?";
const whenOf = (m: number | null, y: number | null) => (m != null && y != null ? `${MON[m]} ${y}` : "");
const ratingLabel = (r: number) => (r > 0 ? `${r} out of 5 stars` : "No rating");
const blank = (): Draft => ({ id: "", name: "", city: "", comment: "", rating: 0, photo: "", source: "Google", consent: false, visible: true, home: true, month: new Date().getMonth(), year: new Date().getFullYear(), file: null, fileName: "", removePhoto: false, photoUrl: "" });

function Avatar({ photo, name, cls }: { photo: string; name: string; cls: string }) {
  const [bad, setBad] = useState(false);
  return (
    <span className={cls} aria-hidden="true">
      {photo && !bad ? <img src={photo} alt="" referrerPolicy="no-referrer" onError={() => setBad(true)} /> : initialsOf(name)}
    </span>
  );
}

export default function TestimonialsClient({ items, failed }: { items: Testimonial[]; failed: boolean }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [seg, setSeg] = useState("All");
  const [menuId, setMenuId] = useState("");
  const [d, setD] = useState<Draft | null>(null);
  const [tried, setTried] = useState(false);
  const [confirmDel, setConfirmDel] = useState(false);
  const [err, setErr] = useState("");
  const [toast, setToast] = useState("");
  const [pending, start] = useTransition();
  const blobRef = useRef("");

  const visN = items.filter((i) => i.visible).length;
  const hidN = items.length - visN;
  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return items.filter((i) => (seg === "All" || (seg === "Visible" ? i.visible : !i.visible)) && (!s || `${i.name} ${i.comment}`.toLowerCase().includes(s)));
  }, [items, q, seg]);

  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 3200); return () => clearTimeout(t); }, [toast]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key !== "Escape") return; if (menuId) setMenuId(""); else if (d) close(); };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  });

  const setPatch = (p: Partial<Draft>) => setD((cur) => (cur ? { ...cur, ...p } : cur));
  function close() { setD(null); setTried(false); setConfirmDel(false); setErr(""); }
  function openNew() { setD(blank()); setTried(false); setErr(""); setMenuId(""); }
  function openEdit(i: Testimonial, del = false) { setD({ ...i, file: null, fileName: "", removePhoto: false, photoUrl: i.photo.startsWith("https://lh3.googleusercontent.com/") ? i.photo : "" }); setConfirmDel(del); setTried(false); setErr(""); setMenuId(""); }

  function toggleVis(i: Testimonial) {
    if (!i.consent) return;
    setMenuId("");
    start(async () => {
      const r = await setTestimonialVisible(i.id, !i.visible);
      if (!r.ok) return setToast(r.error);
      router.refresh();
    });
  }

  function onFile(f: File | undefined) {
    if (!f) return;
    if (f.size > 4 * 1024 * 1024) { setErr("That photo is over 4 MB. Use a smaller JPG, PNG or WebP."); return; }
    if (blobRef.current) URL.revokeObjectURL(blobRef.current);
    blobRef.current = URL.createObjectURL(f);
    setPatch({ file: f, fileName: f.name, photo: blobRef.current, photoUrl: "", removePhoto: false });
  }

  function save() {
    if (!d || pending) return;
    setTried(true);
    if (!d.name.trim() || !d.comment.trim()) return;
    const fd = new FormData();
    fd.set("id", d.id); fd.set("name", d.name); fd.set("city", d.city); fd.set("comment", d.comment);
    fd.set("rating", String(d.rating)); fd.set("source", d.source); fd.set("consent", String(d.consent));
    fd.set("visible", String(d.visible && d.consent)); fd.set("home", String(d.home));
    fd.set("month", d.month == null ? "" : String(d.month)); fd.set("year", d.year == null ? "" : String(d.year));
    fd.set("photoUrl", d.photoUrl); fd.set("removePhoto", String(d.removePhoto));
    if (d.file) fd.set("file", d.file);
    const isNew = !d.id;
    start(async () => {
      const r = await saveTestimonial(fd);
      if (!r.ok) return setErr(r.error);
      close();
      setToast(isNew ? "Testimonial added" : "Saved");
      router.refresh();
    });
  }

  function doDelete() {
    if (!d) return;
    start(async () => {
      const r = await deleteTestimonial(d.id);
      if (!r.ok) return setErr(r.error);
      close();
      setToast("Deleted");
      router.refresh();
    });
  }

  const isNew = d ? !d.id : false;
  const errName = tried && d && !d.name.trim();
  const errComment = tried && d && !d.comment.trim();
  const shownPhoto = d ? (d.photoUrl && !d.removePhoto && !d.file ? d.photoUrl : d.removePhoto ? "" : d.photo) : "";
  const visOn = d ? d.visible && d.consent : false;

  return (
    <>
      <div className="pg">
        <div className="hd">
          <div>
            <h1 className="ad-h1">Testimonials</h1>
            <p className="pg-sub" aria-live="polite">{failed ? "Not available" : `${items.length} total · ${visN} visible${hidN > 0 ? `, ${hidN} hidden` : ""}`}</p>
          </div>
          <div className="hd-a">
            <button type="button" className="btn btn-primary" id="tst-add" onClick={openNew}>Add testimonial</button>
          </div>
        </div>
        {failed && <div className="err-banner" role="alert"><span>Couldn&apos;t load testimonials</span><button type="button" className="btn btn-soft" onClick={() => router.refresh()}>Retry</button></div>}
        {items.length > 0 && (
          <div className="tools" role="search">
            <div className="search">
              <label className="vh" htmlFor="tst-q">Search testimonials by name or text</label>
              <span className="search-ic"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg></span>
              <input id="tst-q" className="in" type="search" placeholder="Search by name or text" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <div className="seg" role="group" aria-label="Filter by visibility">
              {["All", "Visible", "Hidden"].map((l) => <button key={l} type="button" className={l === seg ? "seg-b seg-on" : "seg-b"} aria-pressed={l === seg} onClick={() => setSeg(l)}>{l}</button>)}
            </div>
          </div>
        )}
        {rows.length > 0 && (
          <>
            {(q || seg !== "All") && <div className="sec count" aria-live="polite">Showing {rows.length} of {items.length}</div>}
            <ul className="il il-v" aria-label="Testimonials">
              {rows.map((i) => {
                const when = whenOf(i.month, i.year);
                const menuOpen = menuId === i.id;
                return (
                  <li key={i.id}>
                    <div className={i.visible ? "tr" : "tr tr-off"} onClick={() => openEdit(i)}>
                      <Avatar photo={i.photo} name={i.name} cls="tav" />
                      <button type="button" className="tr-m" id={`trm-${i.id}`} aria-label={`Edit testimonial from ${i.name}`}>
                        <span className="tr-l1">
                          <span className="tr-n">{i.name}</span>
                          {i.rating > 0 && <span className={`stars s${i.rating}`} role="img" aria-label={ratingLabel(i.rating)}>★★★★★</span>}
                          {when && <span className="sec">{when}</span>}
                          <span className="chip chip-gray chip-s">{i.source}</span>
                          {!i.visible && <span className="tr-h"><Icon name="eye-off" size={14} />Hidden</span>}
                        </span>
                        <span className="tr-c">{i.comment}</span>
                      </button>
                      <div className="tr-sw" onClick={(e) => e.stopPropagation()}>
                        <span className="tr-swl" id={`swl-${i.id}`}>{i.consent ? "Visible on site" : "Needs the client's consent"}</span>
                        <button type="button" role="switch" className={i.visible ? "sw sw-on" : "sw"} aria-checked={i.visible} aria-label={`Show testimonial from ${i.name} on the site`} disabled={!i.consent || pending} onClick={() => toggleVis(i)}><span className="sw-k" /></button>
                      </div>
                      <div className="tr-mw" onClick={(e) => e.stopPropagation()}>
                        <button type="button" className="ico-btn" aria-haspopup="menu" aria-expanded={menuOpen} aria-label={`More actions for ${i.name}`} onClick={() => setMenuId(menuOpen ? "" : i.id)}>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" /></svg>
                        </button>
                        {menuOpen && (
                          <>
                            <div className="menu-scrim" onClick={() => setMenuId("")} />
                            <div className="menu tm" role="menu" aria-label={`More actions for ${i.name}`}>
                              <button type="button" role="menuitem" className="menu-i" onClick={() => openEdit(i)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" /><path d="m15 5 4 4" /></svg>Edit</button>
                              <button type="button" role="menuitem" className="menu-i" disabled={!i.consent} onClick={() => toggleVis(i)}><Icon name={i.visible ? "eye-off" : "eye"} size={18} />{i.visible ? "Hide from site" : "Show on site"}</button>
                              <button type="button" role="menuitem" className="menu-i menu-d" onClick={() => openEdit(i, true)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></svg>Delete</button>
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
            <span className="empty-ic"><Icon name="star" size={24} /></span>
            <div className="row-t">No testimonials match your filters</div>
            <div className="sec">Try a different search or show all.</div>
            <button type="button" className="btn btn-soft" onClick={() => { setQ(""); setSeg("All"); }}>Clear filters</button>
          </div>
        )}
        {items.length === 0 && !failed && (
          <div className="il empty-s">
            <span className="empty-ic"><Icon name="star" size={24} /></span>
            <div className="row-t">No testimonials yet. Add the first one.</div>
            <button type="button" className="btn btn-primary" onClick={openNew}>Add testimonial</button>
          </div>
        )}
      </div>

      {d && (
        <>
          <div className="so-scrim" onClick={close} />
          <aside className="so so-w" aria-labelledby="tso-t">
            <div className="so-h">
              <div>
                <h2 className="so-t" id="tso-t">{isNew ? "Add testimonial" : "Edit testimonial"}</h2>
                <div className="sec">{isNew ? "It appears on the site only when Visible is on." : d.name.trim() || " "}</div>
              </div>
              <button type="button" className="ico-btn" id="tso-close" aria-label="Close" onClick={close}><Icon name="x" size={20} /></button>
            </div>
            <div className="so-b">
              <section className="s-pv" aria-labelledby="pv-h">
                <h3 className="cap" id="pv-h">Preview</h3>
                <figure className="tpv">
                  <Avatar photo={shownPhoto} name={d.name} cls="pv-av" />
                  {d.rating > 0 && <span className={`stars s${d.rating}`} role="img" aria-label={ratingLabel(d.rating)}>★★★★★</span>}
                  <span className="pv-q" aria-hidden="true">“</span>
                  <blockquote className="pv-bq"><p className={d.comment.trim() ? "pv-t" : "pv-t pv-t-empty"}>{d.comment.trim() || "The comment will appear here."}</p></blockquote>
                  <figcaption className="pv-n">{d.name.trim() || "Client name"}<span className="pv-src">{d.source}</span></figcaption>
                </figure>
                <p className="sec note-help">How it will look in the Homepage carousel.</p>
              </section>
              <section aria-labelledby="f-c">
                <h3 className="cap" id="f-c">Client</h3>
                <div className="il">
                  <div className={errName ? "ilr ilr-err" : "ilr"}>
                    <label className="ilr-lw"><span className="ilr-l">Full name</span><input id="t-name" className="ilr-in" type="text" autoComplete="off" placeholder="Required" value={d.name} onChange={(e) => setPatch({ name: e.target.value })} aria-required="true" aria-invalid={Boolean(errName)} /></label>
                  </div>
                  <div className="ilr">
                    <label className="ilr-lw"><span className="ilr-l">City</span><input id="t-city" className="ilr-in" type="text" autoComplete="off" placeholder="Optional" value={d.city} onChange={(e) => setPatch({ city: e.target.value })} /></label>
                  </div>
                </div>
                {errName && <p className="fld-err" id="t-name-err">Enter the client&apos;s full name.</p>}
              </section>
              <section aria-labelledby="f-p">
                <h3 className="cap" id="f-p">Profile photo<span className="cap-opt">Optional</span></h3>
                <div className="il">
                  <div className="ilr ph-row">
                    <Avatar photo={shownPhoto} name={d.name} cls="tav tav-lg" />
                    <div className="grow"><div className="row-t">{shownPhoto ? d.fileName || "Photo" : "No photo"}</div><span className="row-s">{shownPhoto ? "Shown on the site." : "Initials are shown instead."}</span></div>
                    <input id="t-file" className="vh" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => onFile(e.target.files?.[0])} />
                    <label className="btn btn-soft ph-btn" htmlFor="t-file">{d.fileName ? "Replace image" : "Upload image"}</label>
                    {shownPhoto && <button type="button" className="btn btn-text" onClick={() => setPatch({ photo: "", file: null, fileName: "", photoUrl: "", removePhoto: true })}>Remove</button>}
                  </div>
                  <div className="ilr">
                    <label className="ilr-lw"><span className="ilr-l">Photo URL</span><input id="t-photo-url" className="ilr-in" type="url" autoComplete="off" placeholder="https://" value={d.photoUrl} onChange={(e) => setPatch({ photoUrl: e.target.value.trim(), file: null, fileName: "", removePhoto: false })} aria-describedby="t-photo-help" /></label>
                  </div>
                </div>
                <p className="sec note-help" id="t-photo-help">Paste the Google profile photo URL or upload a square image. The site will keep its own copy.</p>
              </section>
              <section aria-labelledby="f-r">
                <h3 className="cap" id="f-r">Rating<span className="cap-opt">Optional</span></h3>
                <div className="il">
                  <div className="ilr rt-row">
                    <div role="group" aria-label="Rating, 1 to 5 stars" style={{ display: "flex" }}>
                      {[1, 2, 3, 4, 5].map((n) => <button key={n} type="button" id={`rb-${n}`} className={n <= d.rating ? "rb rb-on" : "rb"} aria-pressed={n === d.rating} aria-label={`${n} ${n === 1 ? "star" : "stars"}`} onClick={() => setPatch({ rating: n })}>{n <= d.rating ? "★" : "☆"}</button>)}
                    </div>
                    <span className="sec rt-t">{d.rating > 0 ? `${d.rating} of 5` : "No rating"}</span>
                    {d.rating > 0 && <button type="button" className="btn btn-text" onClick={() => setPatch({ rating: 0 })}>Clear</button>}
                  </div>
                </div>
                <p className="sec note-help">Leave it empty if there is no rating. No stars are shown on the site.</p>
              </section>
              <section aria-labelledby="f-m">
                <h3 className="cap" id="f-m">Comment<span className="cap-req">Required</span></h3>
                <div className={errComment ? "il il-err" : "il"}>
                  <label className="vh" htmlFor="t-comment">Comment</label>
                  <textarea id="t-comment" className="in in-ta" rows={5} maxLength={MAXC} placeholder="What did the client say?" value={d.comment} onChange={(e) => setPatch({ comment: e.target.value })} aria-required="true" aria-invalid={Boolean(errComment)} />
                </div>
                <div className="fld-row">
                  {errComment && <p className="fld-err" id="t-comment-err">Write the client&apos;s comment.</p>}
                  <span className="sec cnt-c" aria-live="polite">{d.comment.length} / {MAXC}</span>
                </div>
              </section>
              <section aria-labelledby="f-d">
                <h3 className="cap" id="f-d">Details</h3>
                <div className="il">
                  <div className="ilr">
                    <span className="ilr-l" id="l-date">Date</span>
                    <div className="dsel" role="group" aria-labelledby="l-date">
                      <span className="sel2">
                        <label className="vh" htmlFor="t-mo">Month</label>
                        <select id="t-mo" className="ilr-sel" value={d.month ?? ""} onChange={(e) => setPatch({ month: e.target.value === "" ? null : Number(e.target.value) })}>
                          <option value="">Month</option>{MONL.map((m, i) => <option key={m} value={i}>{m}</option>)}
                        </select>
                        <span className="sel-ic"><Icon name="chevron-down" size={16} /></span>
                      </span>
                      <span className="sel2">
                        <label className="vh" htmlFor="t-yr">Year</label>
                        <select id="t-yr" className="ilr-sel" value={d.year ?? ""} onChange={(e) => setPatch({ year: e.target.value === "" ? null : Number(e.target.value) })}>
                          <option value="">Year</option>{YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
                        </select>
                        <span className="sel-ic"><Icon name="chevron-down" size={16} /></span>
                      </span>
                    </div>
                  </div>
                  <div className="ilr">
                    <label className="ilr-l" htmlFor="t-src">Source</label>
                    <div className="dsel">
                      <span className="sel2">
                        <select id="t-src" className="ilr-sel" value={d.source} onChange={(e) => setPatch({ source: e.target.value })}>{SOURCES.map((o) => <option key={o} value={o}>{o}</option>)}</select>
                        <span className="sel-ic"><Icon name="chevron-down" size={16} /></span>
                      </span>
                    </div>
                  </div>
                </div>
              </section>
              <section aria-labelledby="f-v">
                <h3 className="cap" id="f-v">Visibility</h3>
                <div className="il">
                  <button type="button" role="checkbox" className="ilr cbrow" aria-checked={d.consent} onClick={() => setPatch({ consent: !d.consent })}>
                    <span className={d.consent ? "cb cb-on" : "cb"} aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg></span>
                    <span className="grow"><span className="row-t">The client agreed to show their name and photo on the site</span><span className="row-s">Required before this testimonial can be visible.</span></span>
                  </button>
                  <div className="ilr swrow">
                    <div className="grow"><div className="row-t" id="l-vis">Visible on site</div><span className="row-s">{!d.consent ? "Needs the client's consent" : visOn ? "Shown to visitors." : "Hidden from visitors."}</span></div>
                    <button type="button" role="switch" className={visOn ? "sw sw-on" : "sw"} aria-checked={visOn} aria-labelledby="l-vis" disabled={!d.consent} onClick={() => setPatch({ visible: !d.visible })}><span className="sw-k" /></button>
                  </div>
                  <div className="ilr swrow">
                    <div className="grow"><div className="row-t" id="l-home">Show on Homepage carousel</div><span className="row-s">Appears in the carousel while it is visible.</span></div>
                    <button type="button" role="switch" className={d.home ? "sw sw-on" : "sw"} aria-checked={d.home} aria-labelledby="l-home" onClick={() => setPatch({ home: !d.home })}><span className="sw-k" /></button>
                  </div>
                </div>
              </section>
              {err && <p className="fld-err" role="alert">{err}</p>}
            </div>
            <div className="so-f">
              {!confirmDel ? (
                <>
                  {!isNew && <button type="button" className="btn btn-del" onClick={() => setConfirmDel(true)}>Delete testimonial</button>}
                  <span className="grow" />
                  <button type="button" className="btn btn-soft" onClick={close}>Cancel</button>
                  <button type="button" className="btn btn-primary" disabled={pending} aria-busy={pending} onClick={save}>{pending && <span className="spin" aria-hidden="true" />}<span>{pending ? "Saving…" : "Save"}</span></button>
                </>
              ) : (
                <div className="confirm" role="alert">
                  <div className="row-t">Delete this testimonial?</div>
                  <p className="sec">It will be removed from the list and from the site. This can&apos;t be undone.</p>
                  <div className="confirm-a"><button type="button" className="btn btn-soft" onClick={() => setConfirmDel(false)}>Cancel</button><button type="button" className="btn btn-danger" disabled={pending} onClick={doDelete}>Delete testimonial</button></div>
                </div>
              )}
            </div>
          </aside>
        </>
      )}
      {toast && <div className="toast-w" role="status"><div className="toast">{toast}</div></div>}
    </>
  );
}
