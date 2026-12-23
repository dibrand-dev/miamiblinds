import Image from "next/image";
import Link from "next/link";
import { ContactSection } from "../home/ContactSection";
import { Motion } from "../home/Motion";
import home from "../home/Home.module.css";
import { BeforeAfter } from "./BeforeAfter";
import { Breadcrumbs } from "./Breadcrumbs";
import { PageHero } from "./PageHero";
import { ProjectsVideos } from "@/components/video/VideoSections";
import { SHOW_PLACEHOLDER_FLAGS } from "@/config/placeholders";
import { PAIRS, PER_PAGE, PRODUCT_FILTERS, ROOM_FILTERS, filterProjects, slugHref } from "@/content/projects";
import { loadProjects } from "@/lib/content";
import s from "./Page.module.css";

const noun = (n: number) => `${n} ${n === 1 ? "project" : "projects"}`;

export async function ProjectsPage({ filter = "all", page = 1 }: { filter?: string; page?: number }) {
  const everything = await loadProjects();
  const { room, prod, active, list, pages } = filterProjects(filter, everything);
  // Rooms with no published project yet (e.g. Garages) get a filter only once they have one.
  const roomChips = ROOM_FILTERS.filter((r) => r.slug === "all" || r.slug === filter || everything.some((p) => p.room === r.label));
  const cur = Math.min(Math.max(1, page), pages);
  const slice = list.slice((cur - 1) * PER_PAGE, cur * PER_PAGE);
  const base = slugHref(active ? filter : "all");
  const pageHref = (n: number) => (n === 1 ? base : `${base}page/${n}/`);
  const total = list.length;
  const countLine =
    total === 0 ? "Showing 0 projects" : `Showing ${(cur - 1) * PER_PAGE + 1} to ${(cur - 1) * PER_PAGE + slice.length} of ${noun(total)}`;
  const heroIntro = `A look at recent installations across Miami-Dade, Broward and Palm Beach. Showing ${noun(total)}${active ? `: ${active.label}.` : "."}`;

  const chips = (items: typeof ROOM_FILTERS, hit: typeof room, label: string, group: string) => (
    <div role="group" aria-label={group} className={s.pjRow}>
      <span className={s.pjLabel}>{label}</span>
      {items.map((f) => {
        const on = f.slug === "all" ? !hit : f.slug === filter;
        return (
          <Link key={f.slug} href={slugHref(f.slug)} aria-current={on ? "page" : undefined} className={`${s.chip} ${on ? s.chipOn : ""}`}>
            {f.label}
          </Link>
        );
      })}
    </div>
  );

  return (
    <main id="main">
      <Breadcrumbs page="Projects" />
      <PageHero
        eyebrow="Projects"
        heading="Our Work: Window Treatment Projects Across South Florida"
        intro={heroIntro}
        primary={null}
        secondary={null}
        showMedia={false}
      />
      <section aria-labelledby="browse-h" style={{ padding: "clamp(48px,6vw,88px) 0 clamp(64px,8vw,112px)", background: "var(--mb-gray-50)" }}>
        <div className={home.wrap}>
          <div data-reveal="1" style={{ textAlign: "center", maxWidth: 720, margin: "0 auto clamp(28px,3.4vw,44px)" }}>
            <div className={home.eyebrow}>Browse Projects</div>
            <h2 id="browse-h" className={home.h2}>Find projects like yours.</h2>
          </div>
          <nav aria-label="Project filters" style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 12 }}>
            {chips(roomChips, room, "Room", "Filter by room")}
            {chips(PRODUCT_FILTERS, prod, "Product", "Filter by product")}
          </nav>
          <p aria-live="polite" style={{ margin: "0 0 clamp(24px,3vw,36px)", textAlign: "center", fontSize: 15, color: "var(--fg-3)" }}>
            {countLine}
          </p>
          <ul className={s.masonry}>
            {slice.map((p) => (
              <li key={`${p.city}-${p.product}-${p.caption}`} data-reveal="1">
                <figure className={s.fig}>
                  <div
                    role="img"
                    aria-label={p.alt ?? `${p.product} in a ${p.room.toLowerCase().replace(/s$/, "")} in ${p.city}${p.img || p.imgUrl ? "" : " (placeholder photo)"}`}
                    className={s.figImg}
                    style={{ aspectRatio: p.ratio }}
                  >
                    {p.img || p.imgUrl ? (
                      <Image src={p.imgUrl ?? `/images/sample/${p.img}.png`} alt="" fill sizes="(min-width: 1100px) 400px, 100vw" style={{ objectFit: "cover" }} />
                    ) : (
                      <>
                        <div className={home.ph}>Project photo · {p.product}</div>
                        {SHOW_PLACEHOLDER_FLAGS && <span className={s.hubFlag}>Placeholder photo</span>}
                      </>
                    )}
                  </div>
                  <figcaption className={s.figCap}>
                    <div className={s.figMeta}>
                      <span style={{ color: "var(--brand-primary)" }}>{p.city}</span>
                      <span style={{ color: "var(--mb-gray-600)" }}>{p.product}</span>
                    </div>
                    {p.short && p.short !== p.caption && <h3 className={s.projH} style={{ fontSize: 22, marginBottom: 6 }}>{p.short}</h3>}
                    <div className={s.figText}>{p.caption}</div>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          {total === 0 && (
            <p style={{ textAlign: "center", fontSize: 17, color: "var(--fg-2)", padding: "40px 0" }}>
              No projects in this combination yet.{" "}
              <Link href="/projects/" style={{ color: "var(--brand-primary)", textDecoration: "underline" }}>Show all projects</Link>
            </p>
          )}
          {SHOW_PLACEHOLDER_FLAGS && list.some((p) => !p.imgUrl) && (
            <p style={{ margin: "0 0 8px", textAlign: "center" }}>
              <span className={home.flag}>Placeholder: replace sample photos, cities and captions with real projects</span>
            </p>
          )}
          {pages > 1 && (
            <nav aria-label="Pagination" style={{ marginTop: "clamp(32px,4vw,56px)" }}>
              <ul className={s.pager}>
                <li>
                  {cur > 1 ? (
                    <Link href={pageHref(cur - 1)} rel="prev" aria-label="Previous page" className={s.pg}>Previous</Link>
                  ) : (
                    <span aria-disabled="true" className={`${s.pg} ${s.pgOff}`}>Previous</span>
                  )}
                </li>
                {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                  <li key={n}>
                    <Link
                      href={pageHref(n)}
                      aria-label={`Page ${n}`}
                      aria-current={n === cur ? "page" : undefined}
                      className={`${s.pg} ${n === cur ? s.pgOn : ""}`}
                    >
                      {n}
                    </Link>
                  </li>
                ))}
                <li>
                  {cur < pages ? (
                    <Link href={pageHref(cur + 1)} rel="next" aria-label="Next page" className={s.pg}>Next</Link>
                  ) : (
                    <span aria-disabled="true" className={`${s.pg} ${s.pgOff}`}>Next</span>
                  )}
                </li>
              </ul>
            </nav>
          )}
        </div>
      </section>
      {filter === "all" && page === 1 && <ProjectsVideos />}

      <section aria-labelledby="ba-h" style={{ padding: "clamp(80px,10vw,144px) 0" }}>
        <div className={home.wrap}>
          <div data-reveal="1" style={{ maxWidth: 720, marginBottom: "clamp(36px,4vw,56px)" }}>
            <div className={home.eyebrow}>Before &amp; After</div>
            <h2 id="ba-h" className={home.h2}>Same room. A different way to live in it.</h2>
            <p className={home.lead} style={{ margin: "20px 0 0", maxWidth: 540 }}>Drag the handle to compare each room before and after.</p>
            {SHOW_PLACEHOLDER_FLAGS && PAIRS.some((p) => !(p.before && p.after) && !p.photo) && (
              <p style={{ margin: "18px 0 0" }}>
                <span className={home.flag}>Placeholder: replace with real before/after pairs</span>
              </p>
            )}
          </div>
          <BeforeAfter pairs={PAIRS} />
        </div>
      </section>
      <ContactSection heading="Ready to see it in your home?" product="Not sure yet" />
      <Motion />
    </main>
  );
}
