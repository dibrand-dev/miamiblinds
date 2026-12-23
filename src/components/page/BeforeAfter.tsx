"use client";

import { useState } from "react";
import Image from "next/image";
import { Icon } from "../Icon";
import { SHOW_PLACEHOLDER_FLAGS } from "@/config/placeholders";
import home from "../home/Home.module.css";
import s from "./Page.module.css";

type Img = { src: string; alt: string };
type Pair = { title: string; city: string; text: string; room: string; photo?: Img; before?: Img; after?: Img };

export function BeforeAfter({ pairs }: { pairs: Pair[] }) {
  const [vals, setVals] = useState<number[]>(() => pairs.map(() => 50));
  return (
    <>
      <div className={s.baGrid} role="region" aria-label="Before and after comparisons" tabIndex={0}>
        {pairs.map((b, i) => {
          const v = vals[i] ?? 50;
          return (
            <article key={b.title} className={s.baItem}>
              {b.before && b.after ? (
                <div className={s.baBox}>
                  <Image src={b.before.src} alt={b.before.alt} fill sizes="(min-width: 900px) 600px, 100vw" style={{ objectFit: "cover" }} />
                  <Image src={b.after.src} alt={b.after.alt} fill sizes="(min-width: 900px) 600px, 100vw" style={{ objectFit: "cover", clipPath: `inset(0 0 0 ${v}%)` }} />
                  <div aria-hidden="true" className={s.baLine} style={{ left: `${v}%` }} />
                  <div aria-hidden="true" className={s.baHandle} style={{ left: `${v}%` }}>
                    <Icon name="chevron-left" size={16} />
                    <Icon name="chevron-right" size={16} />
                  </div>
                  <span className={s.baBefore}>Before</span>
                  <span className={s.baAfter}>After</span>
                  <input
                    className={s.baRange}
                    type="range"
                    min={0}
                    max={100}
                    value={v}
                    onChange={(e) => {
                      const n = Number(e.target.value);
                      setVals((x) => x.map((y, j) => (j === i ? n : y)));
                    }}
                    aria-label={`Compare before and after: ${b.title}`}
                  />
                </div>
              ) : b.photo ? (
                <div className={s.baBox}>
                  <Image src={b.photo.src} alt={b.photo.alt} fill sizes="(min-width: 900px) 600px, 100vw" style={{ objectFit: "cover" }} />
                </div>
              ) : (
              <div className={s.baBox}>
                <div role="img" aria-label={`Before: placeholder photo of the ${b.room} windows in ${b.city}`} style={{ position: "absolute", inset: 0 }}>
                  <div className={home.ph}>Before photo</div>
                </div>
                <div role="img" aria-label={`After: placeholder photo of the same ${b.room} with new window treatments in ${b.city}`} style={{ position: "absolute", inset: 0, clipPath: `inset(0 0 0 ${v}%)` }}>
                  <div className={home.ph}>After photo</div>
                </div>
                <div aria-hidden="true" className={s.baLine} style={{ left: `${v}%` }} />
                <div aria-hidden="true" className={s.baHandle} style={{ left: `${v}%` }}>
                  <Icon name="chevron-left" size={16} />
                  <Icon name="chevron-right" size={16} />
                </div>
                <span className={s.baBefore}>Before</span>
                <span className={s.baAfter}>After</span>
                {SHOW_PLACEHOLDER_FLAGS && <span className={s.hubFlag}>Placeholder photos</span>}
                <input
                  className={s.baRange}
                  type="range"
                  min={0}
                  max={100}
                  value={v}
                  onChange={(e) => {
                    const n = Number(e.target.value);
                    setVals((x) => x.map((y, j) => (j === i ? n : y)));
                  }}
                  aria-label={`Compare before and after: ${b.title}`}
                />
              </div>
              )}
              <div className={s.projBody} style={{ paddingTop: 16 }}>
                <div className={s.baCity}>{b.city}</div>
                <h3 className={s.baH}>{b.title}</h3>
                <p className={home.benefitP}>{b.text}</p>
              </div>
            </article>
          );
        })}
      </div>
      <p className={s.baHint}>Drag the bar at the bottom of a photo to compare. Swipe sideways for the next pair.</p>
    </>
  );
}
