import { JsonLd, productServiceLd } from "@/lib/jsonld";
import { Button } from "../ui/Button";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "../Icon";
import type { IconName } from "../icon-paths";
import { ContactSection } from "../home/ContactSection";
import { Motion } from "../home/Motion";
import home from "../home/Home.module.css";
import { AnswerBox } from "./AnswerBox";
import { Breadcrumbs } from "./Breadcrumbs";
import type { FaqItem } from "./Faq";
import { PageFaq } from "./PageFaq";
import { faqPathFor } from "@/content/faq-pages";
import { PageHero } from "./PageHero";
import { RelatedLinks, type RelatedItem } from "./RelatedLinks";
import { SHOW_PLACEHOLDER_FLAGS } from "@/config/placeholders";
import { STEPS } from "@/content/products";
import { loadProjectsFor } from "@/lib/content";
import { ProductVideos } from "../video/VideoSections";
import s from "./Page.module.css";

export const PH = "Placeholder: to be confirmed by Miami Blinds.";
export const GEN = "Copy to be confirmed by Miami Blinds.";

export function Flag({ children }: { children: ReactNode }) {
  if (!SHOW_PLACEHOLDER_FLAGS) return null;
  return <span className={home.flag}>{children}</span>;
}

/** Eyebrow + H2 on the left, intro paragraph on the right. */
export function SplitHead({ eyebrow, id, heading, text }: { eyebrow: string; id: string; heading: string; text: string }) {
  return (
    <div data-reveal="1" className={home.whyHead} style={{ marginBottom: "clamp(40px,5vw,64px)" }}>
      <div>
        <div className={home.eyebrow}>{eyebrow}</div>
        <h2 id={id} className={home.h2}>{heading}</h2>
      </div>
      <p className={home.whyP}>{text}</p>
    </div>
  );
}

export function Band({ id, tint, children, top }: { id: string; tint?: boolean; children: ReactNode; top?: boolean }) {
  return (
    <section
      aria-labelledby={id}
      className={tint ? home.blue : undefined}
      style={{ padding: "clamp(64px,8vw,112px) 0", background: tint ? undefined : "#fff", marginTop: top ? "clamp(48px,6vw,88px)" : undefined }}
    >
      <div className={home.wrap}>{children}</div>
    </section>
  );
}

export type IconItem = { icon: IconName; title: string; text: string };

export function IconGrid({ items }: { items: IconItem[] }) {
  return (
    <ul className={home.benefits}>
      {items.map((b) => (
        <li key={b.title} data-reveal="1" className={home.benefit}>
          <span className={home.benefitIcon}><Icon name={b.icon} size={26} /></span>
          <h3 className={home.benefitH}>{b.title}</h3>
          <p className={home.benefitP}>{b.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function BoxGrid({ items, flag }: { items: (IconItem & { flag?: boolean })[]; flag?: string }) {
  return (
    <ul className={s.boxGrid}>
      {items.map((b) => (
        <li key={b.title} data-reveal="1" className={s.box}>
          <span className={s.boxIcon}><Icon name={b.icon} size={26} /></span>
          <h3 className={s.boxH}>{b.title}</h3>
          <p className={home.benefitP}>{b.text}</p>
          {b.flag && flag && SHOW_PLACEHOLDER_FLAGS && (
            <p style={{ margin: 0 }}><Flag>{flag}</Flag></p>
          )}
        </li>
      ))}
    </ul>
  );
}

export type Swatch = { name: string; kicker: string; sub: string; tone: string; pattern: "weave" | "slats" | "none" };

/** Plain CSS swatch (no image request): tone color plus a faint pattern. */
export function SwatchGrid({ items, label }: { items: Swatch[]; label: string }) {
  return (
    <ul className={s.swatchGrid}>
      {items.map((f) => (
        <li key={f.name} data-reveal="1">
          <article className={s.swatch}>
            <div
              role="img"
              aria-label={`${f.name} ${label}, ${f.kicker.toLowerCase()} (sample)`}
              className={s.swatchImg}
              style={{
                background:
                  f.pattern === "weave"
                    ? `repeating-linear-gradient(0deg, rgba(255,255,255,.22) 0 1px, transparent 1px 8px), repeating-linear-gradient(90deg, rgba(255,255,255,.22) 0 1px, transparent 1px 8px), ${f.tone}`
                    : f.pattern === "slats"
                      ? `repeating-linear-gradient(0deg, rgba(0,0,0,.14) 0 2px, transparent 2px 24px), ${f.tone}`
                      : f.tone,
              }}
            />
            <div className={s.swatchBody}>
              <div className={s.projMeta}>{f.kicker}</div>
              <h3 className={s.projH}>{f.name}</h3>
              <div className={s.swatchSub}>{f.sub}</div>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}

export type ProjectItem = { city: string; caption: string; room: string; img?: string; alt?: string; text?: string };

/** Published projects of a product, ready for ProjectsSection. Empty until the first real one is published. */
export async function realProjectItems(product: string, limit = 6): Promise<ProjectItem[]> {
  const list = await loadProjectsFor(product);
  return list
    .filter((p) => p.imgUrl)
    .slice(0, limit)
    .map((p) => ({ city: p.city, room: p.room, caption: p.short, text: p.text, img: p.imgUrl as string, alt: p.alt }));
}

export function ProjectsSection({
  product,
  allHref,
  items,
  extraFlag,
}: {
  product: string;
  allHref: string;
  items: ProjectItem[];
  extraFlag?: boolean;
}) {
  return (
    <Band id="proj-h">
      <div data-reveal="1" className={home.head} style={{ marginBottom: "clamp(36px,4vw,56px)" }}>
        <div style={{ maxWidth: 640 }}>
          <div className={home.eyebrow}>Our work</div>
          <h2 id="proj-h" className={home.h2}>{product} projects.</h2>
        </div>
        <Link href={allHref} className={home.link} style={{ borderBottom: "1px solid var(--brand-primary)" }}>
          View all projects <Icon name="arrow-right" size={16} />
        </Link>
      </div>
      {SHOW_PLACEHOLDER_FLAGS && items.some((p) => !p.img || p.caption.startsWith("Placeholder")) && (
        <p style={{ margin: "0 0 24px" }}>
          <Flag>Placeholder: replace sample projects with real {product} installs</Flag>
        </p>
      )}
      <ul className={s.projGrid}>
        {items.map((p, i) => {
          const placeholder = p.caption.startsWith("Placeholder");
          return (
            <li key={`${p.city}-${i}`} data-reveal="1">
              <article className={s.projCard}>
                <div
                  role="img"
                  aria-label={p.alt ?? `${product} in a ${p.room.toLowerCase().replace(/s$/, "")} in ${p.city}${p.img ? "" : " (placeholder photo)"}`}
                  className={s.projImg}
                >
                  {p.img ? (
                    <Image src={p.img} alt="" fill sizes="(min-width: 1100px) 400px, 100vw" style={{ objectFit: "cover" }} />
                  ) : (
                    <div className={home.ph}>{product} photo</div>
                  )}
                  {(!p.img || extraFlag) && SHOW_PLACEHOLDER_FLAGS && !p.img && (
                    <span className={s.hubFlag}>{placeholder ? "Placeholder photo and caption" : "Placeholder photo"}</span>
                  )}
                </div>
                <div className={s.projBody}>
                  <div className={s.projMeta}>{p.city} · {product}</div>
                  <h3 className={s.projH}>{p.caption}</h3>
                  {p.text && <p className={s.projP}>{p.text}</p>}
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </Band>
  );
}

export function StepsSection({ tint = true, eyebrow = "How It Works", cta = false }: { tint?: boolean; eyebrow?: string; cta?: boolean }) {
  return (
    <section aria-labelledby="how-h" className={tint ? home.blue : undefined} style={{ padding: "clamp(64px,8vw,112px) 0", background: tint ? undefined : "#fff" }}>
      <div className={home.wrap}>
        <div data-reveal="1" className={home.procHead}>
          <div className={home.eyebrow}>{eyebrow}</div>
          <h2 id="how-h" className={home.h2}>From first visit to finished room.</h2>
        </div>
        <ol className={home.steps}>
          {STEPS.map((st) => (
            <li key={st.n} data-reveal="1" className={home.step}>
              <div className={home.stepRule}><span className={home.dot} /><span className={home.rule} /></div>
              <div className={home.stepTop}>
                <span className={home.stepN}>{st.n}</span>
                <span className={home.stepIcon}><Icon name={st.icon} size={28} /></span>
              </div>
              <h3 className={home.stepH}>{st.title}</h3>
              <p className={home.benefitP}>{st.text}</p>
            </li>
          ))}
        </ol>
        {cta && (
          <div data-reveal="1" style={{ display: "flex", justifyContent: "center", marginTop: "clamp(48px,6vw,72px)" }}>
            <Button href="/contact/" size="lg">Book Free In-Home Consultation</Button>
          </div>
        )}
      </div>
    </section>
  );
}

/** Shared frame of the four dedicated product pages. */
export async function DedicatedPage({
  name,
  heroEyebrow = name,
  h1,
  intro,
  heroImage,
  heroImageAlt,
  heroImageLabel,
  projectsHref,
  answerHeading,
  answerText,
  answerFlag,
  faq,
  faqHeading,
  related,
  children,
  contactProduct,
}: {
  name: string;
  heroEyebrow?: string;
  h1: string;
  intro: string;
  heroImage?: string;
  heroImageAlt?: string;
  heroImageLabel?: string;
  projectsHref: string;
  answerHeading: string;
  answerText: string;
  answerFlag?: string;
  faq: FaqItem[];
  faqHeading: string;
  related: RelatedItem[];
  children: ReactNode;
  contactProduct?: string;
}) {
  return (
    <main id="main">
      <Breadcrumbs page={name} parents={[{ label: "Products", href: "/products/" }]} />
      <PageHero
        eyebrow={heroEyebrow}
        heading={h1}
        intro={intro}
        primary={{ label: "Book Free In-Home Consultation", href: "/contact/" }}
        secondary={{ label: "View Our Work", href: projectsHref }}
        image={heroImage}
        imageAlt={heroImageAlt}
        imageLabel={heroImageLabel}
      />
      <AnswerBox heading={answerHeading} text={answerText} flag={answerFlag} />
      {children}
      <ProductVideos product={name} />
      <PageFaq path={faqPathFor(name)} items={faq} heading={faqHeading} />
      <JsonLd data={productServiceLd(name)} />
      <RelatedLinks items={related} />
      <ContactSection product={contactProduct ?? name} />
      <Motion />
    </main>
  );
}
