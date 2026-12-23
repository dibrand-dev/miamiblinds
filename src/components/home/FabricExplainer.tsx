"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Icon } from "../Icon";
import type { Fabric } from "@/lib/content";
import s from "./Home.module.css";

const WORD = ["None", "Minimal", "Low", "Moderate", "High", "Maximum"];

function Meter({ label, n }: { label: string; n: number }) {
  return (
    <div className={s.meter}>
      <span className={s.meterLabel}>{label}</span>
      <span role="img" aria-label={`${label}: ${WORD[n]}`} className={s.segs}>
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className={`${s.seg} ${i < n ? s.segOn : ""}`} />
        ))}
      </span>
      <span className={s.meterWord}>{WORD[n]}</span>
    </div>
  );
}

export function FabricExplainerView({ fabrics: FABRICS, children }: { fabrics: Fabric[]; children?: ReactNode }) {
  const [i, setI] = useState(1);
  const f = FABRICS[i] ?? FABRICS[0]!;
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKey(e: KeyboardEvent, idx: number) {
    const last = FABRICS.length - 1;
    let next = idx;
    if (e.key === "ArrowRight") next = idx === last ? 0 : idx + 1;
    else if (e.key === "ArrowLeft") next = idx === 0 ? last : idx - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setI(next);
    refs.current[next]?.focus();
  }

  return (
    <section id="shades" aria-labelledby="fab-h" className={s.section}>
      <div className={s.wrap}>
        <div data-reveal="1" style={{ maxWidth: 720, marginBottom: "clamp(36px,4vw,56px)" }}>
          <div className={s.eyebrow}>Roller Shades · Fabric Options Explained</div>
          <h2 id="fab-h" className={s.h2}>Choose how much you see, and how much sees you.</h2>
        </div>

        <div role="tablist" aria-label="Fabric openness" className={s.tabs}>
          {FABRICS.map((t, idx) => (
            <button
              key={t.full}
              ref={(el) => {
                refs.current[idx] = el;
              }}
              id={`${base}-tab-${idx}`}
              type="button"
              role="tab"
              aria-selected={idx === i}
              aria-controls={`${base}-panel`}
              tabIndex={idx === i ? 0 : -1}
              onClick={() => setI(idx)}
              onKeyDown={(e) => onKey(e, idx)}
              className={s.tab}
            >
              <span className={s.tabKicker}>{t.kicker}</span>
              <span className={s.tabName}>{t.name}</span>
            </button>
          ))}
        </div>

        <div role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-tab-${i}`} className={s.panel}>
          <div className={s.imgs}>
            <div className={s.imgMain}>
              <Image
                src={f.imgUrl ?? `/images/sample/${f.img}.png`}
                alt={`${f.full} fabric sample over a window`}
                fill
                sizes="(min-width: 900px) 320px, 60vw"
              />
            </div>
            <div className={s.imgCol}>
              <div className={s.imgRoom}>
                <Image
                  src={f.roomUrl ?? `/images/sample/${f.room}.png`}
                  alt={`Room fitted with ${f.full.toLowerCase()}`}
                  fill
                  sizes="(min-width: 900px) 220px, 40vw"
                />
              </div>
              <div className={s.ideal}>
                Ideal for
                <span>{f.ideal}</span>
              </div>
            </div>
          </div>
          <div>
            <div className={s.fabHead}>{f.headline}</div>
            <h3 className={s.fabH}>{f.full}</h3>
            <p className={s.lead} style={{ marginTop: 14 }}>{f.desc}</p>
            <div className={s.meters}>
              <Meter label="Privacy" n={f.p} />
              <Meter label="View out" n={f.v} />
              <Meter label="Natural light" n={f.l} />
            </div>
            <ul className={s.points}>
              {f.points.map((pt) => (
                <li key={pt}>
                  <span>
                    <Icon name="check" size={16} />
                  </span>
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
