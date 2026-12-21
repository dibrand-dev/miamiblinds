"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "../Icon";
import { GOOGLE_RATING, GOOGLE_WRITE_REVIEW_URL } from "@/config/site";
import { SHOW_PLACEHOLDER_FLAGS } from "@/config/placeholders";
import s from "./Home.module.css";

export type TestimonialItem = { name: string; quote: string; photo?: string | null; source?: string };

const initials = (name: string) =>
  name
    .replace(/\./g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((x) => x[0]?.toUpperCase() ?? "")
    .join("");

export function Testimonials({ items: initial }: { items: readonly TestimonialItem[] }) {
  // The server renders every review in a fixed order (for search engines); after hydration the
  // order is shuffled so each page load shows a different set.
  const [items, setItems] = useState<readonly TestimonialItem[]>(initial);
  useEffect(() => {
    const a = [...initial];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j]!, a[i]!];
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setItems(a);
  }, [initial]);
  const N = items.length;
  const [slide, setSlide] = useState(0);
  const [per, setPer] = useState(3);
  const paused = useRef(false);
  const max = Math.max(0, N - per);
  const touchX = useRef<number | null>(null);
  const cur = Math.min(slide, max);

  // Cards per view follows the same breakpoints as the CSS (3 / 2 / 1).
  useEffect(() => {
    const calc = () => setPer(window.innerWidth >= 1100 ? 3 : window.innerWidth >= 640 ? 2 : 1);
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  const go = useCallback((i: number) => setSlide(((i % (max + 1)) + (max + 1)) % (max + 1)), [max]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (!paused.current) setSlide((c) => (c >= max ? 0 : c + 1));
    }, 7000);
    return () => clearInterval(id);
  }, [max]);

  return (
    <section
      id="testimonials"
      aria-labelledby="tst-h"
      className={`${s.section} ${s.dark}`}
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={(e) => {
        if (e.relatedTarget && e.currentTarget.contains(e.relatedTarget as Node)) return;
        paused.current = false;
      }}
    >
      <div className={s.wrap}>
        <div className={s.head}>
          <div>
            <div className={`${s.eyebrow} ${s.eyebrowLight}`}>Testimonials</div>
            <h2 id="tst-h" className={s.tstH}>In our clients&apos; words.</h2>
          </div>
          <div className={s.gBadge}>
            <span className={s.gBadgeLabel}>Google Reviews</span>
            {GOOGLE_RATING ? (
              <span className={s.gBadgeLabel} style={{ textTransform: "none", letterSpacing: "0.02em", fontSize: 14 }}>
                <span aria-hidden="true">{GOOGLE_RATING.value.toFixed(1)} ★★★★★</span>
                <span className={s.sr}>{GOOGLE_RATING.value.toFixed(1)} out of 5 stars, </span>
                {" · "}{GOOGLE_RATING.count} reviews
              </span>
            ) : (
              SHOW_PLACEHOLDER_FLAGS && <span className={s.flag}>Placeholder: rating and review count</span>
            )}
          </div>
        </div>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Customer reviews"
          className={s.viewport}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") go(cur - 1);
            if (e.key === "ArrowRight") go(cur + 1);
          }}
          onTouchStart={(e) => (touchX.current = e.touches[0]?.clientX ?? null)}
          onTouchEnd={(e) => {
            const x0 = touchX.current;
            touchX.current = null;
            const x1 = e.changedTouches[0]?.clientX;
            if (x0 == null || x1 == null || Math.abs(x1 - x0) < 40) return;
            go(x1 < x0 ? cur + 1 : cur - 1);
          }}
          style={{ touchAction: "pan-y" }}
        >
          <ul
            className={s.track}
            style={{
              transform: `translateX(calc(-1 * ${cur} * (100% + ${per === 1 ? 16 : 24}px) / ${per}))`,
            }}
          >
            {items.map((t) => (
              <li key={`${t.name}-${t.quote.slice(0, 12)}`} className={s.slide}>
                <figure className={s.quoteCard}>
                  <span aria-hidden="true" className={s.initials}>
                    {t.photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={t.photo} alt="" width={64} height={64} loading="lazy" decoding="async" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} />
                    ) : (
                      initials(t.name)
                    )}
                  </span>
                  <span aria-hidden="true" className={s.qm}>“</span>
                  <blockquote className={s.quote}>
                    <p>{t.quote}</p>
                  </blockquote>
                  <figcaption className={s.who}>
                    <span className={s.whoName}>{t.name}</span>
                    <span className={s.whoSrc}>{t.source ?? "Google"}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>

        <div className={s.controls}>
          <div className={s.dots} role="group" aria-label="Choose review">
            {max + 1 <= 12 && Array.from({ length: max + 1 }, (_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show reviews starting at ${i + 1} of ${N}`}
                aria-current={i === cur}
                onClick={() => go(i)}
                className={s.dotBtn}
              >
                <span className={s.dotBar} />
              </button>
            ))}
            {max + 1 > 12 && (
              <div aria-hidden="true" style={{ width: "min(260px, 40vw)", height: 2, background: "rgba(255,255,255,0.3)", alignSelf: "center" }}>
                <div style={{ width: `${100 / (max + 1)}%`, height: "100%", background: "#fff", marginLeft: `${(cur * 100) / (max + 1)}%`, transition: "margin 400ms" }} />
              </div>
            )}
          </div>
          <div className={s.arrows}>
            <span className={s.count}>
              {String(cur + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
            </span>
            <button type="button" aria-label="Previous reviews" onClick={() => go(cur - 1)} className={s.arrow}>
              <Icon name="arrow-left" size={18} />
            </button>
            <button type="button" aria-label="Next reviews" onClick={() => go(cur + 1)} className={s.arrow}>
              <Icon name="arrow-right" size={18} />
            </button>
          </div>
        </div>

        <a href={GOOGLE_WRITE_REVIEW_URL} target="_blank" rel="noopener" className={s.reviewsLink}>
          Leave us a review on Google<span className={s.sr}> (opens in a new tab)</span>
        </a>
      </div>
    </section>
  );
}
