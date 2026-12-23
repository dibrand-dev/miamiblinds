/* eslint-disable @next/next/no-img-element -- admin previews show blob: and storage URLs */
"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/Icon";
import { deleteProject, reorderProjects, saveProject, setProjectFeatured, setProjectVisible } from "../actions";

export type Project = {
  id: string; title: string; product: string; room: string; city: string; county: string; description: string; caption: string;
  photo: string; alt: string; visible: boolean; featured: boolean; checked: boolean;
};
type Draft = Project & { file: File | null; fileName: string };

const PRODUCTS = ["Plantation Shutters", "Roller Shades", "Motorized Shades", "Zebra Shades", "Cellular Shades", "Roman Shades", "Wood and Faux-Wood Blinds"];
const ROOMS = ["Living Rooms", "Bedrooms", "Dining Rooms", "Kitchens", "Bathrooms"];
const COUNTIES = ["Miami-Dade", "Broward", "Palm Beach"];
const blank = (): Draft => ({ id: "", title: "", product: "", room: "", city: "", county: "", description: "", caption: "", photo: "", alt: "", visible: false, featured: false, checked: false, file: null, fileName: "" });

function Select({ id, value, onChange, options, placeholder }: { id: string; value: string; onChange: (v: string) => void; options: string[]; placeholder: string }) {
  return (
    <div className="dsel">
      <span className="sel2">
        <select id={id} className="ilr-sel" value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="">{placeholder}</option>
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <span className="sel-ic"><Icon name="chevron-down" size={16} /></span>
      </span>
    </div>
  );
}

export default function ProjectsClient({ items, failed }: { items: Project[]; failed: boolean }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [seg, setSeg] = useState("All");
  const [fProduct, setFProduct] = useState("");
  const [fRoom, setFRoom] = useState("");
  const [menuId, setMenuId] = useState("");
  const [d, setD] = useState<Draft | null>(null);
  const [tried, setTried] = useState(false);
  const [confirmDel, setConfirmDel] = useState(false);
  const [err, setErr] = useState("");
  const [toast, setToast] = useState("");
  const [pending, start] = useTransition();
  const blobRef = useRef("");

  const visN = items.filter((i) => i.visible).length;
  const filtered = Boolean(q.trim() || seg !== "All" || fProduct || fRoom);
  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return items.filter((i) =>
      (seg === "All" || (seg === "Visible" ? i.visible : seg === "Hidden" ? !i.visible : i.featured)) &&
      (!fProduct || i.product === fProduct) && (!fRoom || i.room === fRoom) &&
      (!s || `${i.title} ${i.caption} ${i.description} ${i.city} ${i.county} ${i.product} ${i.room}`.toLowerCase().includes(s)));
  }, [items, q, seg, fProduct, fRoom]);

  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 3200); return () => clearTimeout(t); }, [toast]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key !== "Escape") return; if (menuId) setMenuId(""); else if (d) close(); };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  });

  const setPatch = (p: Partial<Draft>) => setD((cur) => (cur ? { ...cur, ...p } : cur));
  function close() { setD(null); setTried(false); setConfirmDel(false); setErr(""); }
  const openNew = () => { setD(blank()); setTried(false); setErr(""); setMenuId(""); };
  const openEdit = (i: Project, del = false) => { setD({ ...i, file: null, fileName: "" }); setConfirmDel(del); setTried(false); setErr(""); setMenuId(""); };
  const run = (fn: () => Promise<{ ok: boolean; error?: string }>, msg?: string) =>
    start(async () => {
      const r = await fn();
      if (!r.ok) return setToast(r.error ?? "Something went wrong");
      if (msg) setToast(msg);
      router.refresh();
    });

  function toggleVis(i: Project) {
    if (!i.checked) return;
    setMenuId("");
    run(() => setProjectVisible(i.id, !i.visible));
  }

  function move(i: Project, dir: -1 | 1) {
    const ids = items.map((x) => x.id);
    const at = ids.indexOf(i.id);
    const to = at + dir;
    if (to < 0 || to >= ids.length) return;
    ids.splice(to, 0, ids.splice(at, 1)[0] as string);
    run(() => reorderProjects(ids));
  }

  function onFile(f: File | undefined) {
    if (!f) return;
    if (f.size > 4 * 1024 * 1024) { setErr("That photo is over 4 MB. Use a smaller JPG, PNG or WebP."); return; }
    if (blobRef.current) URL.revokeObjectURL(blobRef.current);
    blobRef.current = URL.createObjectURL(f);
    setPatch({ file: f, fileName: f.name, photo: blobRef.current });
  }

  const errs = d && {
    title: !d.title.trim(), product: !d.product, room: !d.room, city: !d.city.trim(),
    photo: !d.photo, alt: Boolean(d.photo) && !d.alt.trim(),
  };
  const anyErr = errs ? Object.values(errs).some(Boolean) : false;

  function save() {
    if (!d || pending) return;
    setTried(true);
    if (anyErr) return;
    const fd = new FormData();
    fd.set("id", d.id); fd.set("title", d.title); fd.set("product", d.product); fd.set("room", d.room); fd.set("city", d.city);
    fd.set("county", d.county); fd.set("description", d.description); fd.set("caption", d.caption); fd.set("alt", d.alt);
    fd.set("visible", String(d.visible && d.checked)); fd.set("featured", String(d.featured)); fd.set("photoChecked", String(d.checked));
    if (d.file) fd.set("file", d.file);
    const isNew = !d.id;
    start(async () => {
      const r = await saveProject(fd);
      if (!r.ok) return setErr(r.error);
      close();
      setToast(isNew ? "Project added" : "Saved");
      router.refresh();
    });
  }

  function doDelete() {
    if (!d) return;
    start(async () => {
      const r = await deleteProject(d.id);
      if (!r.ok) return setErr(r.error);
      close();
      setToast("Deleted");
      router.refresh();
    });
  }

  const isNew = d ? !d.id : false;
  const rowCls = (bad: boolean) => (bad && tried ? "ilr ilr-err" : "ilr");
  const visOn = d ? d.visible && d.checked : false;

  return (
    <>
      <div className="pg">
        <div className="hd">
          <div>
            <h1 className="ad-h1">Projects</h1>
            <p className="pg-sub" aria-live="polite">{failed ? "Not available" : `${items.length} total · ${visN} visible`}</p>
          </div>
          <div className="hd-a"><button type="button" className="btn btn-primary" id="prj-add" onClick={openNew}>Add project</button></div>
        </div>
        {failed && <div className="err-banner" role="alert"><span>Couldn&apos;t load projects</span><button type="button" className="btn btn-soft" onClick={() => router.refresh()}>Retry</button></div>}
        {items.length > 0 && (
          <div className="tools" role="search">
            <div className="search">
              <label className="vh" htmlFor="prj-q">Search projects by title, text, city or product</label>
              <span className="search-ic"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg></span>
              <input id="prj-q" className="in" type="search" placeholder="Search by title, text, city or product" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <div className="seg" role="group" aria-label="Filter by status">
              {["All", "Visible", "Hidden", "Featured"].map((l) => <button key={l} type="button" className={l === seg ? "seg-b seg-on" : "seg-b"} aria-pressed={l === seg} onClick={() => setSeg(l)}>{l}</button>)}
            </div>
            <div className="sel">
              <label className="vh" htmlFor="prj-fp">Filter by product</label>
              <select id="prj-fp" className="in in-sel" value={fProduct} onChange={(e) => setFProduct(e.target.value)}>
                <option value="">All products</option>{PRODUCTS.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
              <span className="sel-ic"><Icon name="chevron-down" size={16} /></span>
            </div>
            <div className="sel">
              <label className="vh" htmlFor="prj-fr">Filter by room</label>
              <select id="prj-fr" className="in in-sel" value={fRoom} onChange={(e) => setFRoom(e.target.value)}>
                <option value="">All rooms</option>{ROOMS.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
              <span className="sel-ic"><Icon name="chevron-down" size={16} /></span>
            </div>
          </div>
        )}
        {rows.length > 0 && (
          <>
            <div className="sec reorder" aria-live="polite">{filtered ? `Order on the site follows this list. Clear filters to reorder. Showing ${rows.length} of ${items.length}.` : "Order on the site follows this list."}</div>
            <ul className="il il-v" aria-label="Projects">
              {rows.map((i, idx) => {
                const menuOpen = menuId === i.id;
                return (
                  <li key={i.id}>
                    <div className={i.visible ? "pr" : "pr pr-off"} onClick={() => openEdit(i)}>
                      <button type="button" className="grip" id={`grip-${i.id}`} aria-label={`Project ${idx + 1} of ${rows.length}. Use the up and down arrow keys to reorder.`} title="Reorder with the arrow keys" disabled={filtered || pending}
                        onClick={(e) => e.stopPropagation()}
                        onKeyDown={(e) => { if (e.key === "ArrowUp" || e.key === "ArrowDown") { e.preventDefault(); move(i, e.key === "ArrowUp" ? -1 : 1); } }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="9" cy="6" r="1.6" /><circle cx="15" cy="6" r="1.6" /><circle cx="9" cy="12" r="1.6" /><circle cx="15" cy="12" r="1.6" /><circle cx="9" cy="18" r="1.6" /><circle cx="15" cy="18" r="1.6" /></svg>
                      </button>
                      <span className="th" aria-hidden="true">
                        {i.photo ? <img src={i.photo} alt="" /> : <span className="th-no"><Icon name="pencil-ruler" size={20} /></span>}
                      </span>
                      <button type="button" className="pr-m" id={`prm-${i.id}`} aria-label={`Edit project ${i.title}`}>
                        <span className="pr-t">{i.title}</span>
                        <span className="pr-tags">
                          <span className="chip chip-gray chip-s">{i.product}</span>
                          <span className="chip chip-gray chip-s">{i.room}</span>
                          {!i.visible && <span className="chip chip-amber chip-s">Hidden</span>}
                        </span>
                        <span className="sec pr-meta">{i.city}{i.county ? `, ${i.county}` : ""}</span>
                      </button>
                      <div className="pr-act" onClick={(e) => e.stopPropagation()}>
                        <button type="button" className={i.featured ? "star star-on" : "star"} aria-pressed={i.featured} aria-label={`${i.featured ? "Remove" : "Feature"} ${i.title} on the Homepage`} title="Featured on Homepage" disabled={pending} onClick={() => run(() => setProjectFeatured(i.id, !i.featured))}>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill={i.featured ? "currentColor" : "none"} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                        </button>
                        <div className="pr-sw">
                          <span className="tr-swl">{i.checked ? "Visible on site" : "Needs the photo check"}</span>
                          <button type="button" role="switch" className={i.visible ? "sw sw-on" : "sw"} aria-checked={i.visible} aria-label={`Show ${i.title} on the site`} disabled={!i.checked || pending} onClick={() => toggleVis(i)}><span className="sw-k" /></button>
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
                              <button type="button" role="menuitem" className="menu-i" disabled={!i.checked} onClick={() => toggleVis(i)}><Icon name={i.visible ? "eye-off" : "eye"} size={18} />{i.visible ? "Hide from site" : "Show on site"}</button>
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
            <span className="empty-ic"><Icon name="pencil-ruler" size={24} /></span>
            <div className="row-t">No projects match your filters</div>
            <div className="sec">Try a different search or show all.</div>
            <button type="button" className="btn btn-soft" onClick={() => { setQ(""); setSeg("All"); setFProduct(""); setFRoom(""); }}>Clear filters</button>
          </div>
        )}
        {items.length === 0 && !failed && (
          <div className="il empty-s">
            <span className="empty-ic"><Icon name="pencil-ruler" size={24} /></span>
            <div className="row-t">No projects yet. Add the first one.</div>
            <button type="button" className="btn btn-primary" onClick={openNew}>Add project</button>
          </div>
        )}
      </div>

      {d && errs && (
        <>
          <div className="so-scrim" onClick={close} />
          <aside className="so so-w" aria-labelledby="pso-t">
            <div className="so-h">
              <div>
                <h2 className="so-t" id="pso-t">{isNew ? "Add project" : "Edit project"}</h2>
                <div className="sec">{isNew ? "It appears on the site only when Visible is on." : d.title.trim() || " "}</div>
              </div>
              <button type="button" className="ico-btn" id="pso-close" aria-label="Close" onClick={close}><Icon name="x" size={20} /></button>
            </div>
            <div className="so-b" id="pso-body">
              <section className="s-pv" aria-labelledby="pv-h">
                <h3 className="cap" id="pv-h">Preview</h3>
                <figure className="pv">
                  <div className="pv-img">
                    {d.photo ? <img src={d.photo} alt="" /> : <span className="pv-no">Cover photo appears here</span>}
                  </div>
                  <figcaption className="pv-cap">
                    <div className="pv-tags"><span className="pv-city">{d.city.trim() || "City"}</span><span className="pv-prod">{d.product || "Product"}</span></div>
                    <div className={d.title.trim() ? "pv-ttl" : "pv-ttl pv-ttl-empty"}>{d.title.trim() || "Project title"}</div>
                  </figcaption>
                </figure>
                <p className="sec note-help">How it will look in the public Projects grid.</p>
              </section>
              <section aria-labelledby="f-d">
                <h3 className="cap" id="f-d">Project</h3>
                <div className="il">
                  <div className={rowCls(errs.title)}>
                    <label className="ilr-lw"><span className="ilr-l">Title</span><input id="p-title" className="ilr-in" type="text" autoComplete="off" placeholder="Required" value={d.title} onChange={(e) => setPatch({ title: e.target.value })} aria-required="true" aria-invalid={tried && errs.title} /></label>
                  </div>
                  <div className={rowCls(errs.product)}><label className="ilr-l" htmlFor="p-product">Product</label><Select id="p-product" value={d.product} onChange={(v) => setPatch({ product: v })} options={PRODUCTS} placeholder="Choose" /></div>
                  <div className={rowCls(errs.room)}><label className="ilr-l" htmlFor="p-room">Room</label><Select id="p-room" value={d.room} onChange={(v) => setPatch({ room: v })} options={ROOMS} placeholder="Choose" /></div>
                  <div className={rowCls(errs.city)}>
                    <label className="ilr-lw"><span className="ilr-l">City</span><input id="p-city" className="ilr-in" type="text" autoComplete="off" placeholder="Required" value={d.city} onChange={(e) => setPatch({ city: e.target.value })} aria-required="true" aria-invalid={tried && errs.city} /></label>
                  </div>
                  <div className="ilr"><label className="ilr-l" htmlFor="p-county">County</label><Select id="p-county" value={d.county} onChange={(v) => setPatch({ county: v })} options={COUNTIES} placeholder="Choose" /></div>
                </div>
                {tried && errs.title && <p className="fld-err" id="p-title-err">Enter a title.</p>}
                {tried && errs.product && <p className="fld-err" id="p-product-err">Choose a product.</p>}
                {tried && errs.room && <p className="fld-err" id="p-room-err">Choose a room.</p>}
                {tried && errs.city && <p className="fld-err" id="p-city-err">Enter the city.</p>}
              </section>
              <section aria-labelledby="f-h">
                <h3 className="cap" id="f-h">Headline</h3>
                <div className="il">
                  <label className="vh" htmlFor="p-cap">Headline</label>
                  <textarea id="p-cap" className="in in-ta" rows={2} maxLength={140} placeholder="A short sentence, like: Dark wood shutters on a sliding door." value={d.caption} onChange={(e) => setPatch({ caption: e.target.value })} />
                </div>
                <p className="sec note-help">The big line under the photo on the product pages and the service area pages.</p>
              </section>
              <section aria-labelledby="f-s">
                <h3 className="cap" id="f-s">Short description<span className="cap-opt">Optional</span></h3>
                <div className="il">
                  <label className="vh" htmlFor="p-desc">Short description</label>
                  <textarea id="p-desc" className="in in-ta" rows={3} maxLength={160} placeholder="One or two sentences about the project." value={d.description} onChange={(e) => setPatch({ description: e.target.value })} />
                </div>
                <p className="sec note-help">Shown under the photo on the Projects page and in the Homepage gallery. If it is empty, the headline is shown there.</p>
              </section>
              <section aria-labelledby="f-p">
                <h3 className="cap" id="f-p">Photo<span className="cap-req">Required</span></h3>
                <div className="il">
                  <div className="ilr ph-row">
                    <span className="th" aria-hidden="true">{d.photo ? <img src={d.photo} alt="" /> : <span className="th-no"><Icon name="pencil-ruler" size={20} /></span>}</span>
                    <div className="grow"><div className="row-t">{d.photo ? d.fileName || "Photo" : "No photo"}</div><span className="row-s">{d.photo ? "Shown on the site." : "Add a photo of the finished project."}</span></div>
                    <input id="p-files" className="vh" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => onFile(e.target.files?.[0])} />
                    <label className="btn btn-soft ph-btn" htmlFor="p-files">{d.photo ? "Replace photo" : "Choose photo"}</label>
                  </div>
                  <div className={tried && errs.alt ? "ilr ilr-err" : "ilr"} style={{ alignItems: "flex-start" }}>
                    <label className="ilr-lw" style={{ alignItems: "flex-start", paddingTop: 12 }}><span className="ilr-l">Alt text</span><textarea className="ilr-in" style={{ height: "auto", minHeight: 72, padding: "12px 0", resize: "vertical" }} rows={3} placeholder="White plantation shutters in a Coral Springs living room." value={d.alt} onChange={(e) => setPatch({ alt: e.target.value })} aria-required="true" aria-invalid={tried && errs.alt} /></label>
                  </div>
                </div>
                <p className="sec note-help">JPG, PNG or WebP, up to 4 MB. Alt text describes the photo for people who can&apos;t see it, and for search engines.</p>
                {tried && errs.photo && <p className="fld-err" role="alert">Add a photo.</p>}
                {tried && errs.alt && <p className="fld-err" role="alert">Describe the photo in the alt text.</p>}
              </section>
              <section aria-labelledby="f-v">
                <h3 className="cap" id="f-v">Visibility</h3>
                <div className="il">
                  <div className="ilr swrow">
                    <div className="grow"><div className="row-t" id="l-feat">Featured on Homepage</div><span className="row-s">Shown in the Homepage &quot;Our Work&quot; section while it is visible.</span></div>
                    <button type="button" role="switch" className={d.featured ? "sw sw-on" : "sw"} aria-checked={d.featured} aria-labelledby="l-feat" onClick={() => setPatch({ featured: !d.featured })}><span className="sw-k" /></button>
                  </div>
                  <div className="ilr swrow">
                    <div className="grow"><div className="row-t" id="l-vis">Visible on site</div><span className="row-s">{!d.checked ? "Turn on after you confirm the photo check below." : visOn ? "Shown to visitors." : "Hidden from visitors."}</span></div>
                    <button type="button" role="switch" className={visOn ? "sw sw-on" : "sw"} aria-checked={visOn} aria-labelledby="l-vis" disabled={!d.checked} onClick={() => setPatch({ visible: !d.visible })}><span className="sw-k" /></button>
                  </div>
                  <button type="button" role="checkbox" className="ilr cbrow" aria-checked={d.checked} onClick={() => setPatch({ checked: !d.checked })}>
                    <span className={d.checked ? "cb cb-on" : "cb"} aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg></span>
                    <span className="grow"><span className="row-t">No people&apos;s faces, house numbers or street names are visible in these photos.</span><span className="row-s">Required before this project can be visible.</span></span>
                  </button>
                </div>
              </section>
              {err && <p className="fld-err" role="alert">{err}</p>}
            </div>
            <div className="so-f">
              {!confirmDel ? (
                <>
                  {!isNew && <button type="button" className="btn btn-del" onClick={() => setConfirmDel(true)}>Delete project</button>}
                  <span className="grow" />
                  <button type="button" className="btn btn-soft" onClick={close}>Cancel</button>
                  <button type="button" className="btn btn-primary" disabled={pending} aria-busy={pending} onClick={save}>{pending && <span className="spin" aria-hidden="true" />}<span>{pending ? "Saving…" : "Save"}</span></button>
                </>
              ) : (
                <div className="confirm" role="alert">
                  <div className="row-t">Delete this project?</div>
                  <p className="sec">It will be removed from the list and from the site. This can&apos;t be undone.</p>
                  <div className="confirm-a"><button type="button" className="btn btn-soft" onClick={() => setConfirmDel(false)}>Cancel</button><button type="button" className="btn btn-danger" disabled={pending} onClick={doDelete}>Delete project</button></div>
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
