"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { saveHours } from "../actions";

type Day = { open: boolean; opens: string; closes: string };
export type HoursData = { weekday: Day; saturday: Day; sunday: Day };
const ROWS: { key: keyof HoursData; label: string }[] = [
  { key: "weekday", label: "Monday to Friday" },
  { key: "saturday", label: "Saturday" },
  { key: "sunday", label: "Sunday" },
];

export default function ContactClient({ initial, failed, fixed, areas }: { initial: HoursData; failed: boolean; fixed: { label: string; value: string }[]; areas: { name: string; cities: string }[] }) {
  const router = useRouter();
  const [h, setH] = useState<HoursData>(initial);
  const [err, setErr] = useState("");
  const [toast, setToast] = useState("");
  const [pending, start] = useTransition();
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 3200); return () => clearTimeout(t); }, [toast]);
  const set = (k: keyof HoursData, p: Partial<Day>) => setH((c) => ({ ...c, [k]: { ...c[k], ...p } }));

  function save() {
    if (pending) return;
    for (const r of ROWS) {
      const d = h[r.key];
      if (d.open && (!d.opens || !d.closes)) return setErr(`Enter the opening and closing time for ${r.label}.`);
      if (d.open && d.opens >= d.closes) return setErr(`${r.label}: closing time must be after opening time.`);
    }
    setErr("");
    const fd = new FormData();
    for (const r of ROWS) { const d = h[r.key]; fd.set(`${r.key}Open`, String(d.open)); fd.set(`${r.key}Opens`, d.opens); fd.set(`${r.key}Closes`, d.closes); }
    start(async () => {
      const res = await saveHours(fd);
      if (!res.ok) return setErr(res.error);
      setToast("Saved");
      router.refresh();
    });
  }

  return (
    <>
      <div className="pg">
        <div className="hd">
          <div><h1 className="ad-h1">Contact and areas</h1><p className="pg-sub">{failed ? "Not available" : "Business hours and contact details"}</p></div>
          <div className="hd-a"><button type="button" className="btn btn-primary" disabled={pending} aria-busy={pending} onClick={save}>{pending && <span className="spin" aria-hidden="true" />}<span>{pending ? "Saving…" : "Save hours"}</span></button></div>
        </div>
        {failed && <div className="err-banner" role="alert"><span>Couldn&apos;t load the hours</span><button type="button" className="btn btn-soft" onClick={() => router.refresh()}>Retry</button></div>}

        <section aria-labelledby="h-t" style={{ marginBottom: 24 }}>
          <h3 className="cap" id="h-t">Business hours</h3>
          <div className="il">
            {ROWS.map((r) => {
              const d = h[r.key];
              return (
                <div className="ilr swrow" key={r.key} style={{ gap: 12, flexWrap: "wrap" }}>
                  <div className="grow"><div className="row-t" id={`hr-${r.key}`}>{r.label}</div><span className="row-s">{d.open ? "Open" : "Closed"}</span></div>
                  {d.open && (
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                      <label className="vh" htmlFor={`o-${r.key}`}>{r.label} opens</label>
                      <input id={`o-${r.key}`} className="ilr-in" type="time" value={d.opens} onChange={(e) => set(r.key, { opens: e.target.value })} style={{ width: 120 }} />
                      <span className="sec">to</span>
                      <label className="vh" htmlFor={`c-${r.key}`}>{r.label} closes</label>
                      <input id={`c-${r.key}`} className="ilr-in" type="time" value={d.closes} onChange={(e) => set(r.key, { closes: e.target.value })} style={{ width: 120 }} />
                    </span>
                  )}
                  <button type="button" role="switch" className={d.open ? "sw sw-on" : "sw"} aria-checked={d.open} aria-labelledby={`hr-${r.key}`} onClick={() => set(r.key, { open: !d.open })}><span className="sw-k" /></button>
                </div>
              );
            })}
          </div>
          <p className="sec note-help">Shown in the footer and on the Contact page, and sent to Google as opening hours. Times are Miami time. Keep them identical to the Google Business Profile.</p>
          {err && <p className="fld-err" role="alert">{err}</p>}
        </section>

        <section aria-labelledby="f-t" style={{ marginBottom: 24 }}>
          <h3 className="cap" id="f-t">Contact details</h3>
          <div className="il">
            {fixed.map((f) => (
              <div className="ilr" key={f.label}><span className="ilr-l">{f.label}</span><span className="sec" style={{ textAlign: "right", overflowWrap: "anywhere" }}>{f.value}</span></div>
            ))}
          </div>
          <p className="sec note-help">These must match the Google Business Profile exactly, so they are changed by Dibrand. Write to norberto@dibrand.co if one needs to change.</p>
        </section>

        <section aria-labelledby="a-t">
          <h3 className="cap" id="a-t">Service areas</h3>
          <div className="il">
            {areas.map((a) => (
              <div className="ilr" key={a.name} style={{ alignItems: "flex-start" }}><span className="ilr-l">{a.name}</span><span className="sec" style={{ textAlign: "right" }}>{a.cities}</span></div>
            ))}
          </div>
          <p className="sec note-help">Counties and cities are part of the site structure and its search markup, so they are changed by Dibrand too.</p>
        </section>
      </div>
      {toast && <div className="toast-w" role="status"><div className="toast">{toast}</div></div>}
    </>
  );
}
