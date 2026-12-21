"use client";

import { useEffect, useState } from "react";
import { Icon } from "../Icon";
import s from "./Page.module.css";

export type TocItem = { id: string; title: string };

/** Table of contents with scroll-spy: sticky sidebar on desktop, collapsible on mobile. Links are plain anchors. */
export function LegalToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const spy = () => {
      let cur = items[0]?.id ?? "";
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top <= 150) cur = it.id;
      }
      setActive(cur);
    };
    const t = window.setTimeout(spy, 120);
    window.addEventListener("scroll", spy, { passive: true });
    window.addEventListener("resize", spy);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("scroll", spy);
      window.removeEventListener("resize", spy);
    };
  }, [items]);

  return (
    <>
      <details className={s.tocM}>
        <summary>
          On this page <span className={s.chev}><Icon name="chevron-down" size={18} /></span>
        </summary>
        <nav aria-label="Table of contents (mobile)" style={{ padding: "4px 18px 14px" }}>
          <ol className={s.tocOl}>
            {items.map((it) => (
              <li key={it.id}><a href={`#${it.id}`} className={s.tocMLink}>{it.title}</a></li>
            ))}
          </ol>
        </nav>
      </details>
      <nav className={s.tocD} aria-label="Table of contents">
        <div className={s.eyebrow} style={{ marginBottom: 14 }}>On this page</div>
        <ol className={s.tocOl}>
          {items.map((it) => (
            <li key={it.id}>
              <a href={`#${it.id}`} aria-current={active === it.id ? "true" : "false"} className={`${s.tocA} ${active === it.id ? s.tocAOn : ""}`}>
                {it.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
