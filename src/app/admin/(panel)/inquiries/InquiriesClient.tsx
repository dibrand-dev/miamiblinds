"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/Icon";
import { deleteLeads, updateLead } from "../actions";

export type Lead = {
  id: string; name: string; phone: string; email: string | null; city: string | null; product: string | null;
  message: string | null; status: "New" | "Contacted" | "Closed"; note: string; created_at: string;
};

const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fd = (d: Date) => `${MON[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
const ft = (d: Date) => {
  const h = d.getHours(), m = d.getMinutes();
  return `${(h % 12) || 12}:${m < 10 ? "0" : ""}${m} ${h >= 12 ? "PM" : "AM"}`;
};
const CHIP = { New: "chip chip-blue", Contacted: "chip chip-amber", Closed: "chip chip-gray" } as const;
const RANGES = ["Any time", "Today", "Last 7 days", "Last 30 days"];
const STATUSES = ["New", "Contacted", "Closed"] as const;
const DAY = 86400000;

export default function InquiriesClient({ leads, failed }: { leads: Lead[]; failed: boolean }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All");
  const [range, setRange] = useState("Any time");
  const [openId, setOpenId] = useState("");
  const [stDraft, setStDraft] = useState<Lead["status"]>("New");
  const [noteDraft, setNoteDraft] = useState("");
  const [err, setErr] = useState("");
  const [pending, start] = useTransition();
  const [toast, setToast] = useState("");
  const [now] = useState(() => Date.now());
  const [sel, setSel] = useState<Set<string>>(new Set());
  const [confirmDel, setConfirmDel] = useState(false);
  const allRef = useRef<HTMLInputElement>(null);

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return leads.filter((l) => {
      const at = new Date(l.created_at);
      if (status !== "All" && l.status !== status) return false;
      if (s && ![l.name, l.phone, l.email, l.city, l.product].join(" ").toLowerCase().includes(s)) return false;
      if (range === "Today") return at.toDateString() === new Date().toDateString();
      if (range === "Last 7 days") return now - at.getTime() <= 7 * DAY;
      if (range === "Last 30 days") return now - at.getTime() <= 30 * DAY;
      return true;
    });
  }, [leads, q, status, range, now]);

  // Only select what is on screen: drop ids that were filtered out or deleted.
  const chosen = useMemo(() => rows.filter((l) => sel.has(l.id)).map((l) => l.id), [rows, sel]);
  const allOn = rows.length > 0 && chosen.length === rows.length;
  useEffect(() => { if (allRef.current) allRef.current.indeterminate = chosen.length > 0 && !allOn; }, [chosen.length, allOn]);
  const toggle = (id: string) => setSel((c) => { const n = new Set(c); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const toggleAll = () => setSel(allOn ? new Set() : new Set(rows.map((l) => l.id)));
  const clearSel = () => { setSel(new Set()); setConfirmDel(false); setErr(""); };
  function removeSelected() {
    if (!chosen.length || pending) return;
    start(async () => {
      const r = await deleteLeads(chosen);
      if (!r.ok) return setErr(r.error);
      const n = r.data?.deleted ?? chosen.length;
      clearSel();
      setToast(n === 1 ? "1 inquiry deleted" : `${n} inquiries deleted`);
      router.refresh();
    });
  }

  const cur = leads.find((l) => l.id === openId);
  const open = (l: Lead) => { setOpenId(l.id); setStDraft(l.status); setNoteDraft(l.note); setErr(""); };
  const close = () => setOpenId("");

  useEffect(() => {
    if (!openId) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpenId("");
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [openId]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  function save() {
    if (!cur) return;
    start(async () => {
      const r = await updateLead(cur.id, stDraft, noteDraft);
      if (!r.ok) return setErr(r.error);
      setToast("Changes saved");
      setOpenId("");
      router.refresh();
    });
  }

  const count = `${rows.length} ${rows.length === 1 ? "inquiry" : "inquiries"}`;
  const clear = () => { setQ(""); setStatus("All"); setRange("Any time"); };

  return (
    <>
      <div className="pg">
        <h1 className="ad-h1">Inquiries</h1>
        <p className="pg-sub">Consultation requests sent from the website form.</p>
        {failed && <div className="err-banner" role="alert"><span>We couldn&apos;t load your inquiries. Check your connection and try again.</span><button type="button" className="btn btn-soft" onClick={() => router.refresh()}>Try again</button></div>}
        {leads.length > 0 && (
          <div className="tools" role="search">
            <div className="search">
              <label className="vh" htmlFor="inq-q">Search inquiries</label>
              <span className="search-ic"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg></span>
              <input id="inq-q" className="in" type="search" placeholder="Search name, phone, email or city" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <div className="seg" role="group" aria-label="Filter by status">
              {["All", ...STATUSES].map((l) => (
                <button key={l} type="button" className={l === status ? "seg-b seg-on" : "seg-b"} aria-pressed={l === status} onClick={() => setStatus(l)}>{l}</button>
              ))}
            </div>
            <div className="sel">
              <label className="vh" htmlFor="inq-r">Filter by date</label>
              <select id="inq-r" className="in in-sel" value={range} onChange={(e) => setRange(e.target.value)}>
                {RANGES.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
              <span className="sel-ic"><Icon name="chevron-down" size={16} /></span>
            </div>
          </div>
        )}
        {rows.length > 0 && (
          <>
            {chosen.length > 0 ? (
              <div className="selbar" role="region" aria-label="Selected inquiries" aria-live="polite">
                {!confirmDel ? (
                  <>
                    <span className="selbar-n">{chosen.length} selected</span>
                    <button type="button" className="btn btn-soft" onClick={clearSel}>Clear selection</button>
                    <button type="button" className="btn btn-danger" onClick={() => setConfirmDel(true)}><Icon name="trash" size={18} />Delete selected</button>
                  </>
                ) : (
                  <>
                    <span className="selbar-n">Delete {chosen.length} {chosen.length === 1 ? "inquiry" : "inquiries"}? This can&apos;t be undone.</span>
                    <button type="button" className="btn btn-soft" onClick={() => setConfirmDel(false)}>Cancel</button>
                    <button type="button" className="btn btn-danger" disabled={pending} aria-busy={pending} onClick={removeSelected}>{pending && <span className="spin" aria-hidden="true" />}<span>{pending ? "Deleting…" : "Delete"}</span></button>
                  </>
                )}
                {err && <span className="fld-err" role="alert" style={{ flexBasis: "100%" }}>{err}</span>}
              </div>
            ) : (
              <div className="sec count" aria-live="polite">{count}</div>
            )}
            <div className="il gr-wrap" role="table" aria-label="Consultation requests">
              <div className="gr gr-h" role="row">
                <div role="columnheader" className="gr-k"><input ref={allRef} type="checkbox" className="ck" aria-label="Select all inquiries" checked={allOn} onChange={toggleAll} /></div><div role="columnheader">Date and time</div><div role="columnheader">Name</div><div role="columnheader" className="c-ph">Phone</div><div role="columnheader" className="c-em">Email</div><div role="columnheader" className="c-ci">City</div><div role="columnheader">Product</div><div role="columnheader">Status</div>
              </div>
              {rows.map((l) => {
                const at = new Date(l.created_at);
                const isNew = l.status === "New";
                return (
                  <div className="gr gr-r" role="row" key={l.id} onClick={() => open(l)}>
                    <div className="gr-k" role="cell" onClick={(e) => e.stopPropagation()}><input type="checkbox" className="ck" aria-label={`Select inquiry from ${l.name}`} checked={sel.has(l.id)} onChange={() => toggle(l.id)} /></div>
                    <div className="gr-c" role="cell">{fd(at)}<small>{ft(at)}</small></div>
                    <div className="gr-c" role="cell"><button type="button" className={isNew ? "name-btn name-new" : "name-btn"} aria-label={`Open inquiry from ${l.name}`}>{isNew && <span className="udot" aria-hidden="true" />}{l.name}</button></div>
                    <div className="gr-c c-ph" role="cell">{l.phone}</div>
                    <div className="gr-c c-em" role="cell">{l.email ?? ""}</div>
                    <div className="gr-c c-ci" role="cell">{l.city ?? ""}</div>
                    <div className="gr-c" role="cell">{l.product ?? ""}</div>
                    <div role="cell"><span className={CHIP[l.status]}>{l.status}</span></div>
                  </div>
                );
              })}
            </div>
            <ul className="icards" aria-label="Consultation requests">
              {rows.map((l) => {
                const at = new Date(l.created_at);
                return (
                  <li key={l.id} className="icard-li">
                    <input type="checkbox" className="ck" aria-label={`Select inquiry from ${l.name}`} checked={sel.has(l.id)} onChange={() => toggle(l.id)} />
                    <button type="button" className="icard" aria-label={`Open inquiry from ${l.name}`} onClick={() => open(l)}>
                      <span className="icard-top"><span className="icard-n">{l.status === "New" && <span className="udot" aria-hidden="true" />}{l.name}</span><span className={CHIP[l.status]}>{l.status}</span></span>
                      <span className="sec" style={{ display: "block" }}>{l.product} · {l.city}</span>
                      <span className="sec" style={{ display: "block" }}>{fd(at)} at {ft(at)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </>
        )}
        {leads.length > 0 && rows.length === 0 && (
          <div className="il empty-s">
            <span className="empty-ic"><Icon name="mail" size={24} /></span>
            <div className="row-t">No inquiries match your filters</div>
            <div className="sec">Try a different search or date range.</div>
            <button type="button" className="btn btn-soft" onClick={clear}>Clear filters</button>
          </div>
        )}
        {leads.length === 0 && !failed && (
          <div className="il empty-s">
            <span className="empty-ic"><Icon name="mail" size={24} /></span>
            <div className="row-t">No inquiries yet</div>
            <div className="sec" style={{ maxWidth: 340 }}>No inquiries yet. They will appear here when someone fills in the form.</div>
          </div>
        )}
      </div>

      {cur && (
        <>
          <div className="so-scrim" onClick={close} />
          <aside className="so" aria-labelledby="so-t">
            <div className="so-h">
              <div>
                <h2 className="so-t" id="so-t">{cur.name}</h2>
                <div className="sec">Received {fd(new Date(cur.created_at))} at {ft(new Date(cur.created_at))}</div>
              </div>
              <button type="button" className="ico-btn" aria-label="Close details" onClick={close}><Icon name="x" size={20} /></button>
            </div>
            <div className="so-b">
              <section aria-labelledby="so-c">
                <h3 className="cap" id="so-c">Contact</h3>
                <div className="il">
                  <a className="ilr" href={`tel:+1${cur.phone.replace(/\D/g, "")}`}><span className="ilr-l" style={{ width: 96, whiteSpace: "nowrap" }}>Phone</span><span className="ilr-v" style={{ color: "var(--accent)" }}>{cur.phone}</span><span className="chev" style={{ color: "var(--accent)" }}><Icon name="phone" size={18} /></span></a>
                  {cur.email && <a className="ilr" href={`mailto:${cur.email}`}><span className="ilr-l" style={{ width: 96, whiteSpace: "nowrap" }}>Email</span><span className="ilr-v" style={{ color: "var(--accent)" }}>{cur.email}</span><span className="chev" style={{ color: "var(--accent)" }}><Icon name="mail" size={18} /></span></a>}
                  <div className="ilr"><span className="ilr-l" style={{ width: 96, whiteSpace: "nowrap" }}>City</span><span className="ilr-v">{cur.city}</span></div>
                  <div className="ilr"><span className="ilr-l" style={{ width: 96, whiteSpace: "nowrap" }}>Product</span><span className="ilr-v">{cur.product}</span></div>
                </div>
              </section>
              <section aria-labelledby="so-m">
                <h3 className="cap" id="so-m">Message</h3>
                <div className="il"><p className="msg">{cur.message}</p></div>
              </section>
              <section aria-labelledby="so-s">
                <h3 className="cap" id="so-s">Status</h3>
                <div className="il so-seg">
                  <span className="row-t" style={{ fontWeight: 400 }}>Current status</span>
                  <div className="seg" role="group" aria-label="Inquiry status">
                    {STATUSES.map((l) => <button key={l} type="button" className={l === stDraft ? "seg-b seg-on" : "seg-b"} aria-pressed={l === stDraft} onClick={() => setStDraft(l)}>{l}</button>)}
                  </div>
                </div>
              </section>
              <section aria-labelledby="so-n">
                <h3 className="cap" id="so-n">Internal note</h3>
                <div className="il"><label className="vh" htmlFor="so-note">Internal note</label><textarea id="so-note" className="in in-ta" rows={4} placeholder="Add a note for your team" value={noteDraft} onChange={(e) => setNoteDraft(e.target.value)} /></div>
                <div className="sec note-help">Only your team can see this note.</div>
              </section>
              {err && <p className="fld-err" role="alert">{err}</p>}
            </div>
            <div className="so-f">
              <span className="grow" />
              <button type="button" className="btn btn-soft" onClick={close}>Cancel</button>
              <button type="button" className="btn btn-primary" disabled={pending} aria-busy={pending} onClick={save}>{pending && <span className="spin" aria-hidden="true" />}<span>{pending ? "Saving…" : "Save changes"}</span></button>
            </div>
          </aside>
        </>
      )}
      {toast && <div className="toast-w" role="status"><div className="toast">{toast}</div></div>}
    </>
  );
}
