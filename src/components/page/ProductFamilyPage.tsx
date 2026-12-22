import Link from "next/link";
import { Icon } from "../Icon";
import { ContactSection } from "../home/ContactSection";
import { Motion } from "../home/Motion";
import home from "../home/Home.module.css";
import { AnswerBox } from "./AnswerBox";
import { Breadcrumbs } from "./Breadcrumbs";
import type { FaqItem } from "./Faq";
import { PageFaq } from "./PageFaq";
import { PageHero } from "./PageHero";
import { RelatedLinks } from "./RelatedLinks";
import { JsonLd, productServiceLd } from "@/lib/jsonld";
import { SHOW_PLACEHOLDER_FLAGS } from "@/config/placeholders";
import { CATALOG, CITIES_LINE, FAMILY, FAMILY_HERO, STEPS, type FamilyName } from "@/content/products";
import s from "./Page.module.css";

const PH = "Placeholder: to be confirmed by Miami Blinds.";

export async function ProductFamilyPage({ name }: { name: FamilyName }) {
  const D = FAMILY[name];
  const projectsHref = `/projects/${D.slug}/`;
  const faq: FaqItem[] = [
    { q: `What are ${name}?`, a: D.answer[0] as string, placeholder: D.faq1Placeholder },
    { q: `Who are ${name} best for?`, a: `${D.who} ${PH} If you are not sure, we bring samples to your free in-home consultation so you can see them in your own light.`, placeholder: true },
    { q: `How do ${name} work?`, a: D.how, placeholder: !!D.howPlaceholder },
    { q: `Can ${name} be motorized?`, a: `${PH} Meanwhile, see our`, linkHref: "/motorized-shades/", linkLabel: "motorized shades", aAfter: ".", placeholder: true },
    { q: "Do you serve my city?", a: `We serve Miami-Dade, Broward and Palm Beach counties. That includes ${CITIES_LINE}.` },
  ];
  return (
    <main id="main">
      <Breadcrumbs page={name} parents={[{ label: "Products", href: "/products/" }]} />
      <PageHero
        eyebrow={name}
        heading={`${name} in South Florida`}
        intro={D.intro}
        primary={{ label: "Book Free In-Home Consultation", href: "/contact/" }}
        secondary={{ label: "View Our Work", href: projectsHref }}
        imageLabel={`${name} photo`}
        image={FAMILY_HERO[name]?.src}
        imageAlt={FAMILY_HERO[name]?.alt}
      />
      <AnswerBox heading={`What are ${name}?`} text={D.answer.join(" ")} flag={D.flagNote} />

      <section aria-labelledby="ben-h" className={`${home.blue}`} style={{ marginTop: "clamp(48px,6vw,88px)", padding: "clamp(64px,8vw,112px) 0" }}>
        <div className={home.wrap}>
          <div data-reveal="1" className={home.whyHead} style={{ marginBottom: "clamp(40px,5vw,64px)" }}>
            <div>
              <div className={home.eyebrow}>Why {name}</div>
              <h2 id="ben-h" className={home.h2}>{D.benHeading}</h2>
            </div>
            <p className={home.whyP}>{CATALOG[name].text}</p>
          </div>
          <ul className={home.benefits}>
            {D.benefits.map((b) => (
              <li key={b.title} data-reveal="1" className={home.benefit}>
                <span className={home.benefitIcon}><Icon name={b.icon} size={26} /></span>
                <h3 className={home.benefitH}>{b.title}</h3>
                <p className={home.benefitP}>{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="proj-h" style={{ padding: "clamp(64px,8vw,112px) 0", background: "#fff" }}>
        <div className={home.wrap}>
          <div data-reveal="1" className={home.head} style={{ marginBottom: "clamp(36px,4vw,56px)" }}>
            <div style={{ maxWidth: 640 }}>
              <div className={home.eyebrow}>Our work</div>
              <h2 id="proj-h" className={home.h2}>{name} projects.</h2>
            </div>
            <Link href={projectsHref} className={home.link} style={{ borderBottom: "1px solid var(--brand-primary)" }}>
              View all projects <Icon name="arrow-right" size={16} />
            </Link>
          </div>
          {SHOW_PLACEHOLDER_FLAGS && (
            <p style={{ margin: "0 0 24px" }}>
              <span className={home.flag}>Placeholder: replace sample projects with real {name} installs</span>
            </p>
          )}
          <ul className={s.projGrid}>
            {D.projects.map((p) => (
              <li key={p.city} data-reveal="1">
                <article className={s.projCard}>
                  <div
                    role="img"
                    aria-label={`${name} in a ${p.room.toLowerCase().replace(/s$/, "")} in ${p.city} (placeholder photo)`}
                    className={s.projImg}
                  >
                    <div className={home.ph}>{name} photo</div>
                  </div>
                  <div className={s.projBody}>
                    <div className={s.projMeta}>{p.city} · {name}</div>
                    <h3 className={s.projH}>{p.caption ?? "Placeholder caption: describe the room and the window."}</h3>
                    {SHOW_PLACEHOLDER_FLAGS && (
                      <p style={{ margin: 0 }}>
                        <span className={home.flag}>{p.caption ? "Placeholder photo" : "Placeholder photo and caption"}</span>
                      </p>
                    )}
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="how-h" className={home.blue} style={{ padding: "clamp(64px,8vw,112px) 0" }}>
        <div className={home.wrap}>
          <div data-reveal="1" className={home.procHead}>
            <div className={home.eyebrow}>How It Works</div>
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
        </div>
      </section>

      <PageFaq path={CATALOG[name].href} items={faq} heading={`${name} questions.`} />
      <JsonLd data={productServiceLd(name)} />
      <RelatedLinks
        items={D.related.map((k) => ({ title: k, text: CATALOG[k].text, href: CATALOG[k].href, label: `Explore ${k}` }))}
      />
      <ContactSection product={name === "Vertical Blinds" ? "Blinds" : "Not sure yet"} />
      <Motion />
    </main>
  );
}
