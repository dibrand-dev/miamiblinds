"use client";

import { useId, useState } from "react";
import { Icon } from "../Icon";
import { SHOW_PLACEHOLDER_FLAGS } from "@/config/placeholders";
import s from "./Page.module.css";

export type FaqItem = {
  q: string;
  a: string;
  linkHref?: string;
  linkLabel?: string;
  aAfter?: string;
  /** Draft text not yet confirmed by Miami Blinds: shown with a tag while placeholders are on, never in JSON-LD. */
  placeholder?: boolean;
};

/**
 * Accordion. All answers stay in the HTML (collapsed with CSS, not removed), so crawlers and AI
 * assistants read every answer. Pair with <FaqJsonLd /> on the page.
 */
export function Faq({
  items,
  eyebrow = "FAQ",
  heading = "Frequently asked questions.",
  intro = "Short, direct answers to what homeowners ask us most.",
  firstOpen = true,
}: {
  items: FaqItem[];
  eyebrow?: string;
  heading?: string;
  intro?: string;
  firstOpen?: boolean;
}) {
  const uid = useId();
  items = items.filter((it) => !it.placeholder || SHOW_PLACEHOLDER_FLAGS);
  const [open, setOpen] = useState<Record<number, boolean>>(firstOpen ? { 0: true } : {});
  return (
    <section aria-labelledby={`${uid}-h`} className={s.faq}>
      <div className={s.faqGrid}>
        <div>
          <div className={s.eyebrow} style={{ marginBottom: 16 }}>{eyebrow}</div>
          <h2 id={`${uid}-h`} className={s.h2}>{heading}</h2>
          <p className={s.faqIntro}>{intro}</p>
        </div>
        <div className={s.faqList}>
          {items.map((it, i) => {
            const isOpen = !!open[i];
            return (
              <div key={it.q} className={s.faqItem}>
                <h3>
                  <button
                    type="button"
                    id={`${uid}-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${uid}-a${i}`}
                    onClick={() => setOpen((o) => ({ ...o, [i]: !o[i] }))}
                    className={s.faqBtn}
                  >
                    <span>{it.q}</span>
                    <span className={s.faqIcon}>
                      <Icon name={isOpen ? "minus" : "plus"} size={18} />
                    </span>
                  </button>
                </h3>
                <div id={`${uid}-a${i}`} role="region" aria-labelledby={`${uid}-q${i}`} data-open={isOpen} className={s.faqPanel}>
                  <div className={s.faqPanelIn}>
                    <p className={s.faqA}>
                      {it.a}
                      {it.placeholder && SHOW_PLACEHOLDER_FLAGS && (
                        <>
                          {" "}
                          <span className={s.flagInline}>Placeholder</span>
                        </>
                      )}
                      {it.linkHref && (
                        <>
                          {" "}
                          <a href={it.linkHref}>{it.linkLabel}</a>
                          {it.aAfter}
                        </>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** FAQPage structured data. Only the questions actually shown on the page. */
export function FaqJsonLd({ items }: { items: FaqItem[] }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.filter((it) => !it.placeholder).map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: `${it.a}${it.linkLabel ? ` ${it.linkLabel}` : ""}${it.aAfter ?? ""}`.trim() },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />;
}
