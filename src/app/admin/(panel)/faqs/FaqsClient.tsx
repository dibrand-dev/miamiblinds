"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/Icon";
import { deleteFaq, saveFaq, setFaqVisible } from "../actions";

export type Faq = { id: string; page: string; question: string; answer: string; visible: boolean };
type Page = { path: string; label: string };
const MAXQ = 300;
const MAXA = 3000;
const blank = (page: string): Faq => ({ id: "", page, question: "", answer: "", visible: true });

export default function FaqsClient({ items, pages, failed }: { items: Faq[]; pages: Page[]; failed: boolean }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [pg, setPg] = useState("");
  const [d, setD] = useState<Faq | null>(null);
  const [tried, setTried] = useState(false);
  const [confirmDel, setConfirmDel] = useState(false);
  const [err, setErr] = useState("");
  const [toast, setToast] = useState("");
  const [pending, start] = useTransition();

  const label = (path: string) => pages.find((p) => p.path === path)?.label ?? path;
  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return items.filter((i) => (!pg || i.page === pg) && (!s || `${i.question} ${i.answer}`.toLowerCase().includes(s)));
  }, [items, q, pg]);
  const visN = items.filter((i) => i.visible).length;

  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 3200); return () => clearTimeout(t); }, [toast]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape" && d) close(); };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  });

  const patch = (p: Partial<Faq>) => setD((cur) => (cur ? { ...cur, ...p } : cur));
  function close() { setD(null); setTried(false); setConfirmDel(false); setErr(""); }
  function openNew() { setD(blank(pg || pages[0]?.path || "")); setTried(false); setErr(""); }
  function openEdit(i: Faq, del = false) { setD({ ...i }); setConfirmDel(del); setTried(false); setErr(""); }

  function toggle(i: Faq) {
    start(async () => {
      const r = await setFaqVisible(i.id, !i.visible);
      if (!r.ok) return setToast(r.error);
      router.refresh();
    });
  }

  function save() {
    if (!d || pending) return;
    setTried(true);
    if (d.question.trim().length < 3 || d.answer.trim().length < 3 || !d.page) return;
    const fd = new FormData();
    fd.set("id", d.id); fd.set("page", d.page); fd.set("question", d.question); fd.set("answer", d.answer); fd.set("visible", String(d.visible));
    const isNew = !d.id;
    start(async () => {
      const r = await saveFaq(fd);
      if (!r.ok) return setErr(r.error);
      close();
      setToast(isNew ? "Question added" : "Saved");
      router.refresh();
    });
  }

  function doDelete() {
    if (!d) return;
    start(async () => {
      const r = await deleteFaq(d.id);
      if (!r.ok) return setErr(r.error);
      close();
      setToast("Deleted");
      router.refresh();
    });
  }

  const isNew = d ? !d.id : false;
  const errQ = tried && d && d.question.trim().length < 3;
  const errA = tried && d && d.answer.trim().length < 3;

  return (
    <>
      <div className="pg">
        <div className="hd">
          <div>
            <h1 className="ad-h1">FAQs</h1>
            <p className="pg-sub" aria-live="polite">{failed ? "Not available" : `${items.length} added · ${visN} visible`}</p>
          </div>
          <div className="hd-a"><button type="button" className="btn btn-primary" onClick={openNew}>Add question</button></div>
        </div>
        <p className="sec" style={{ marginBottom: 16 }}>Questions added here appear after the ones already on each page, and are included in the page&apos;s search markup (FAQPage).</p>
        {failed && <div className="err-banner" role="alert"><span>Couldn&apos;t load FAQs</span><button type="button" className="btn btn-soft" onClick={() => router.refresh()}>Retry</button></div>}
        {items.length > 0 && (
          <div className="tools" role="search">
            <div className="search">
              <label className="vh" htmlFor="faq-q">Search questions</label>
              <span className="search-ic"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg></span>
              <input id="faq-q" className="in" type="search" placeholder="Search questions" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <span className="sel2">
              <label className="vh" htmlFor="faq-pg">Filter by page</label>
              <select id="faq-pg" className="ilr-sel" value={pg} onChange={(e) => setPg(e.target.value)}>
                <option value="">All pages</option>
                {pages.map((p) => <option key={p.path} value={p.path}>{p.label}</option>)}
              </select>
              <span className="sel-ic"><Icon name="chevron-down" size={16} /></span>
            </span>
          </div>
        )}
        {rows.length > 0 && (
          <ul className="il il-v" aria-label="FAQs">
            {rows.map((i) => (
              <li key={i.id}>
                <div className={i.visible ? "tr fr" : "tr fr tr-off"} onClick={() => openEdit(i)}>
                  <button type="button" className="tr-m" aria-label={`Edit question: ${i.question}`}>
                    <span className="tr-l1">
                      <span className="tr-n">{i.question}</span>
                      <span className="chip chip-gray chip-s">{label(i.page)}</span>
                      {!i.visible && <span className="tr-h"><Icon name="eye-off" size={14} />Hidden</span>}
                    </span>
                    <span className="tr-c">{i.answer}</span>
                  </button>
                  <div className="tr-sw" onClick={(e) => e.stopPropagation()}>
                    <span className="tr-swl">Visible on site</span>
                    <button type="button" role="switch" className={i.visible ? "sw sw-on" : "sw"} aria-checked={i.visible} aria-label={`Show this question on the site: ${i.question}`} disabled={pending} onClick={() => toggle(i)}><span className="sw-k" /></button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
        {items.length > 0 && rows.length === 0 && (
          <div className="il empty-s">
            <span className="empty-ic"><Icon name="message-circle" size={24} /></span>
            <div className="row-t">No questions match your filters</div>
            <button type="button" className="btn btn-soft" onClick={() => { setQ(""); setPg(""); }}>Clear filters</button>
          </div>
        )}
        {items.length === 0 && !failed && (
          <div className="il empty-s">
            <span className="empty-ic"><Icon name="message-circle" size={24} /></span>
            <div className="row-t">No extra questions yet. Add the first one.</div>
            <button type="button" className="btn btn-primary" onClick={openNew}>Add question</button>
          </div>
        )}
      </div>

      {d && (
        <>
          <div className="so-scrim" onClick={close} />
          <aside className="so so-w" aria-labelledby="fso-t">
            <div className="so-h">
              <div>
                <h2 className="so-t" id="fso-t">{isNew ? "Add question" : "Edit question"}</h2>
                <div className="sec">{label(d.page)}</div>
              </div>
              <button type="button" className="ico-btn" aria-label="Close" onClick={close}><Icon name="x" size={20} /></button>
            </div>
            <div className="so-b">
              <section aria-labelledby="f-pg">
                <h3 className="cap" id="f-pg">Page</h3>
                <div className="il">
                  <div className="ilr">
                    <label className="ilr-l" htmlFor="fq-page">Appears on</label>
                    <div className="dsel">
                      <span className="sel2">
                        <select id="fq-page" className="ilr-sel" value={d.page} onChange={(e) => patch({ page: e.target.value })}>
                          {pages.map((p) => <option key={p.path} value={p.path}>{p.label}</option>)}
                        </select>
                        <span className="sel-ic"><Icon name="chevron-down" size={16} /></span>
                      </span>
                    </div>
                  </div>
                </div>
              </section>
              <section aria-labelledby="f-q">
                <h3 className="cap" id="f-q">Question<span className="cap-req">Required</span></h3>
                <div className={errQ ? "il il-err" : "il"}>
                  <label className="vh" htmlFor="fq-q">Question</label>
                  <textarea id="fq-q" className="in in-ta" rows={2} maxLength={MAXQ} placeholder="What do homeowners ask?" value={d.question} onChange={(e) => patch({ question: e.target.value })} aria-required="true" aria-invalid={Boolean(errQ)} />
                </div>
                <div className="fld-row">{errQ && <p className="fld-err">Write the question.</p>}<span className="sec cnt-c">{d.question.length} / {MAXQ}</span></div>
              </section>
              <section aria-labelledby="f-a">
                <h3 className="cap" id="f-a">Answer<span className="cap-req">Required</span></h3>
                <div className={errA ? "il il-err" : "il"}>
                  <label className="vh" htmlFor="fq-a">Answer</label>
                  <textarea id="fq-a" className="in in-ta" rows={7} maxLength={MAXA} placeholder="A short, direct answer in plain text." value={d.answer} onChange={(e) => patch({ answer: e.target.value })} aria-required="true" aria-invalid={Boolean(errA)} />
                </div>
                <div className="fld-row">{errA && <p className="fld-err">Write the answer.</p>}<span className="sec cnt-c">{d.answer.length} / {MAXA}</span></div>
                <p className="sec note-help">Plain text only. Lead with the answer in the first sentence: search engines and AI assistants quote it.</p>
              </section>
              <section aria-labelledby="f-v">
                <h3 className="cap" id="f-v">Visibility</h3>
                <div className="il">
                  <div className="ilr swrow">
                    <div className="grow"><div className="row-t" id="fq-vis">Visible on site</div><span className="row-s">{d.visible ? "Shown to visitors." : "Hidden from visitors."}</span></div>
                    <button type="button" role="switch" className={d.visible ? "sw sw-on" : "sw"} aria-checked={d.visible} aria-labelledby="fq-vis" onClick={() => patch({ visible: !d.visible })}><span className="sw-k" /></button>
                  </div>
                </div>
              </section>
              {err && <p className="fld-err" role="alert">{err}</p>}
            </div>
            <div className="so-f">
              {!confirmDel ? (
                <>
                  {!isNew && <button type="button" className="btn btn-del" onClick={() => setConfirmDel(true)}>Delete question</button>}
                  <span className="grow" />
                  <button type="button" className="btn btn-soft" onClick={close}>Cancel</button>
                  <button type="button" className="btn btn-primary" disabled={pending} aria-busy={pending} onClick={save}>{pending && <span className="spin" aria-hidden="true" />}<span>{pending ? "Saving…" : "Save"}</span></button>
                </>
              ) : (
                <div className="confirm" role="alert">
                  <div className="row-t">Delete this question?</div>
                  <p className="sec">It will be removed from the site. This can&apos;t be undone.</p>
                  <div className="confirm-a"><button type="button" className="btn btn-soft" onClick={() => setConfirmDel(false)}>Cancel</button><button type="button" className="btn btn-danger" disabled={pending} onClick={doDelete}>Delete question</button></div>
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
