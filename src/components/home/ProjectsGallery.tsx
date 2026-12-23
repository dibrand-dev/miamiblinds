"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "../Icon";
import { SHOW_PLACEHOLDER_FLAGS } from "@/config/placeholders";
import { PRODUCT_FILTERS, ROOMS } from "@/content/sample-home";
import s from "./Home.module.css";

export type GalleryProject = {
  img: string | null;
  imgUrl?: string | null;
  alt?: string;
  room: string;
  product: string;
  city: string;
  ratio: string;
  caption: string;
};

export function ProjectsGallery({ projects }: { projects: readonly GalleryProject[] }) {
  const [room, setRoom] = useState<string>("All Rooms");
  const [product, setProduct] = useState<string>("All Products");
  const [ba, setBa] = useState(50);

  const shown = projects.filter(
    (p) => (room === "All Rooms" || p.room === room) && (product === "All Products" || p.product === product),
  );

  return (
    <section id="work" aria-labelledby="work-h" className={`${s.section} ${s.gray}`}>
      <div className={s.wrap}>
        <div data-reveal="1" className={s.workHead}>
          <div className={s.eyebrow}>Our Work</div>
          <h2 id="work-h" className={s.workH}>Real homes. Finished beautifully.</h2>
          <p className={s.workP}>A look at recent installations across Dade, Broward and Palm Beach.</p>
        </div>

        <div className={s.filters}>
          <div role="group" aria-label="Filter by room" className={s.chipRow}>
            <span className={s.chipLabel}>Room</span>
            {ROOMS.map((r) => (
              <button key={r} type="button" aria-pressed={r === room} onClick={() => setRoom(r)} className={s.chip}>
                {r}
              </button>
            ))}
          </div>
          <div role="group" aria-label="Filter by product" className={s.chipRow}>
            <span className={s.chipLabel}>Product</span>
            {PRODUCT_FILTERS.map((p) => (
              <button key={p} type="button" aria-pressed={p === product} onClick={() => setProduct(p)} className={s.chip}>
                {p}
              </button>
            ))}
          </div>
        </div>

        <div aria-live="polite" className={s.masonry}>
          {shown.map((p) => (
            <figure key={`${p.city}-${p.caption}`} className={s.fig}>
              <div className={s.fill} style={{ aspectRatio: p.ratio }}>
                {p.img || p.imgUrl ? (
                  <Image
                    src={p.imgUrl ?? `/images/sample/${p.img}.png`}
                    alt={p.alt ?? `${p.product} in a ${p.room.toLowerCase().replace(/s$/, "")} in ${p.city}`}
                    fill
                    sizes="(min-width: 1100px) 400px, (min-width: 700px) 45vw, 100vw"
                  />
                ) : (
                  <div className={s.ph}>Project photo · {p.product}</div>
                )}
              </div>
              <figcaption className={s.figcap}>
                <div className={s.meta}>
                  <span className={s.metaCity}>{p.city}</span>
                  <span className={s.metaProduct}>{p.product}</span>
                </div>
                <div className={s.caption}>{p.caption}</div>
              </figcaption>
            </figure>
          ))}
        </div>
        {shown.length === 0 && (
          <p className={s.empty}>
            No projects in this combination yet.{" "}
            <button
              type="button"
              className={s.reset}
              onClick={() => {
                setRoom("All Rooms");
                setProduct("All Products");
              }}
            >
              Show all projects
            </button>
          </p>
        )}
        {SHOW_PLACEHOLDER_FLAGS && (
          <p className={s.flagRow}>
            <span className={s.flag}>Placeholder: replace sample photos, cities and captions with real projects</span>
          </p>
        )}

        <div data-reveal="1" className={s.ba}>
          <div>
            <div className={s.eyebrow}>Before &amp; After</div>
            <h3 className={s.baH}>Same room. A different way to live in it.</h3>
            <p className={s.baP}>Drag the handle to see how sheer sun screen shades soften the glare while keeping the water view.</p>
            {SHOW_PLACEHOLDER_FLAGS && (
              <p style={{ margin: "18px 0 0" }}>
                <span className={s.flag}>Placeholder: replace with a real before/after pair</span>
              </p>
            )}
          </div>
          <div className={s.baBox}>
            <Image
              src="/images/before-after-living-room.jpg"
              alt="Before: living room windows without shades, harsh glare"
              fill
              sizes="(min-width: 900px) 600px, 100vw"
              className={s.baBefore}
            />
            <Image
              src="/images/before-after-living-room.jpg"
              alt="After: the same living room with sun screen roller shades"
              fill
              sizes="(min-width: 900px) 600px, 100vw"
              style={{ clipPath: `inset(0 0 0 ${ba}%)` }}
            />
            <div aria-hidden="true" className={s.baLine} style={{ left: `${ba}%` }} />
            <div aria-hidden="true" className={s.baHandle} style={{ left: `${ba}%` }}>
              <Icon name="chevron-left" size={16} />
              <Icon name="chevron-right" size={16} />
            </div>
            <span className={s.baTag} style={{ left: 16, color: "var(--mb-blue-900)", background: "#fff" }}>Before</span>
            <span className={s.baTag} style={{ right: 16, color: "#fff", background: "var(--mb-blue-900)" }}>After</span>
            <input
              type="range"
              min={0}
              max={100}
              value={ba}
              onChange={(e) => setBa(Number(e.target.value))}
              aria-label="Compare before and after"
              className={s.baRange}
            />
          </div>
        </div>

        <div className={s.center} style={{ marginTop: "clamp(48px,6vw,80px)" }}>
          <Link
            href="/projects/"
            className={s.link}
            style={{
              border: "2px solid var(--brand-primary)",
              borderRadius: "var(--radius-1)",
              padding: "16px 34px",
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: "var(--ls-caps)",
            }}
          >
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
