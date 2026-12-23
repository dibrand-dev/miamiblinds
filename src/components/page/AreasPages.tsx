import Image from "next/image";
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
import { Band, Flag } from "./ProductSections";
import { RelatedLinks } from "./RelatedLinks";
import { JsonLd, countyServiceLd } from "@/lib/jsonld";
import { SHOW_PLACEHOLDER_FLAGS } from "@/config/placeholders";
import { PHONE_DISPLAY, PHONE_TEL } from "@/config/site";
import { AREAS, joinList, type Area } from "@/content/areas";
import { CATALOG } from "@/content/products";
import { loadProjects } from "@/lib/content";
import s from "./Page.module.css";

const COUNTY_HERO: Record<string, { src: string; alt: string }> = {
  Broward: {
    src: "/images/broward-county-aerial.jpg",
    alt: "Aerial view of the Fort Lauderdale beachfront and waterway with yachts and palm-lined streets",
  },
  "Palm Beach": {
    src: "/images/palm-beach-county-jupiter-lighthouse.jpg",
    alt: "Jupiter Inlet Lighthouse on the Palm Beach County coast with turquoise water, paddleboarders and boats",
  },
  "Miami-Dade": {
    src: "/images/miami-dade-county-ocean-drive.jpg",
    alt: "Ocean Drive in Miami Beach at dusk with Art Deco hotels, neon signs and palm trees",
  },
};

export function ServiceAreasPage() {
  return (
    <main id="main">
      <Breadcrumbs page="Service Areas" />
      <PageHero
        eyebrow="Service Areas"
        heading="Areas We Serve in South Florida"
        intro="We serve Miami-Dade, Broward and Palm Beach counties. We come to you anywhere in those counties, and if you do not see your city listed, ask us."
        primary={{ label: "Book Free In-Home Consultation", href: "/contact/" }}
        secondary={{ label: "View Our Work", href: "/projects/" }}
        image="/images/south-florida-aerial.jpg"
        imageAlt="Aerial view of Miami Beach at sunset with the Miami skyline across the bay"
      />
      <section aria-labelledby="counties-h" style={{ padding: "clamp(80px,10vw,144px) 0" }}>
        <div className={home.wrap}>
          <div data-reveal="1" style={{ maxWidth: 680, marginBottom: "clamp(40px,5vw,64px)" }}>
            <div className={home.eyebrow}>Three Counties</div>
            <h2 id="counties-h" className={home.h2}>Where we install.</h2>
          </div>
          <ul className={s.areaGrid}>
            {AREAS.map((c) => (
              <li key={c.slug} data-reveal="1" style={{ display: "flex" }}>
                <article className={s.areaCard}>
                  <h3 className={s.areaCardH}>{c.short}</h3>
                  <ul className={s.areaCities}>
                    {c.cities.map((city) => <li key={city}>{city}</li>)}
                  </ul>
                  <Link href={`/service-areas/${c.slug}/`} className={home.link} style={{ borderBottom: "1px solid var(--brand-primary)", alignSelf: "flex-start" }}>
                    View {c.short} service area <Icon name="arrow-right" size={16} />
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ContactSection />
      <Motion />
    </main>
  );
}

export async function CountyPage({ area }: { area: Area }) {
  const key = area.short;
  const cityList = joinList(area.cities);
  const others = AREAS.filter((a) => a.slug !== area.slug);
  const pool = await loadProjects();
  const cityNames: readonly string[] = area.cities;
  const inCounty = pool.filter((p) => cityNames.includes(p.city));
  const usingRealProjects = pool.some((p) => p.imgUrl);
  const projects = usingRealProjects
    ? inCounty.slice(0, 6)
    : area.projectCities
        .map((c) => pool.find((p) => p.city === c))
        .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const faq: FaqItem[] = [
    {
      q: `Do you offer free in-home consultations in ${area.full}?`,
      a: `Yes. We visit your home in ${area.full}, listen to your goals and bring samples so you can see them in your own light. The consultation is free and comes with no obligation.`,
    },
    { q: `Which cities do you serve in ${area.full}?`, a: `We serve ${cityList}. If you do not see your city listed, ask us.` },
    {
      q: "Which products can I choose from?",
      a: "You can choose plantation shutters, roller shades, motorized shades, zebra shades, cellular shades, Roman shades and wood and faux-wood blinds. Every product is custom made to your exact openings.",
      linkHref: "/products/",
      linkLabel: "See all products",
      aAfter: ".",
    },
    {
      q: "Do you repair existing shutters, blinds and shades?",
      a: "Yes. We repair plantation shutters, blinds and shades, whether or not we installed them. Send us a message or call, and we will take a look and tell you what can be fixed.",
    },
    {
      q: "How do I book a visit?",
      a: "Call us at",
      linkHref: PHONE_TEL,
      linkLabel: PHONE_DISPLAY,
      aAfter: " or send a request from our contact page. The in-home consultation is free.",
    },
  ];

  return (
    <main id="main">
      <Breadcrumbs page={key} parents={[{ label: "Service Areas", href: "/service-areas/" }]} />
      <PageHero
        eyebrow="Service Areas"
        heading={`Window Treatments and Shutters in ${area.full}`}
        intro={`Free in-home consultations, custom-made shades and shutters, and installation by our own team across ${area.full}.`}
        primary={{ label: "Book Free In-Home Consultation", href: "/contact/" }}
        secondary={{ label: "View Our Work", href: "/projects/" }}
        {...(COUNTY_HERO[key] ? { image: COUNTY_HERO[key].src, imageAlt: COUNTY_HERO[key].alt } : { imageLabel: `${key} photo` })}
      />
      <AnswerBox
        heading={`Do you serve ${area.full}?`}
        text={`Yes. Miami Blinds serves ${area.full}, including ${cityList}. We come to your home for a free in-home consultation, then measure, make and install everything with our own team.`}
      />

      <Band id="cities-h" tint top>
        <div className={s.abSplit} style={{ alignItems: "start", gap: "clamp(32px,5vw,80px)" }}>
          <div data-reveal="1">
            <div className={home.eyebrow}>Cities</div>
            <h2 id="cities-h" className={home.h2}>Cities we serve in {area.full}.</h2>
            <p className={home.lead} style={{ margin: "20px 0 0", maxWidth: 460 }}>
              We come to you for a free in-home consultation. If you do not see your city listed, ask us.
            </p>
          </div>
          <ul data-reveal="1" className={s.cityCols}>
            {area.cities.map((c) => (
              <li key={c}><span aria-hidden="true" className={s.cityDot} />{c}</li>
            ))}
          </ul>
        </div>
      </Band>

      <Band id="offer-h">
        <div data-reveal="1" style={{ maxWidth: 680, marginBottom: "clamp(40px,5vw,64px)" }}>
          <div className={home.eyebrow}>What we offer here</div>
          <h2 id="offer-h" className={home.h2}>Window treatments for {key} homes.</h2>
          <p className={home.lead} style={{ margin: "20px 0 0" }}>
            Every product is custom made to your exact openings and installed by our own team. Choose a style to see how it works.
          </p>
        </div>
        <ul className={s.offerGrid}>
          {Object.entries(CATALOG).map(([title, p]) => (
            <li key={title} data-reveal="1">
              <article className={s.offerCard}>
                <div className={s.offerImg}>
                  {p.img ? (
                    <Image src={p.img.startsWith("/") ? p.img : `/images/sample/${p.img}.png`} alt={p.alt} fill sizes="(min-width: 1100px) 400px, 100vw" style={{ objectFit: "cover" }} />
                  ) : (
                    <>
                      <div className={home.ph}>{title} photo</div>
                      {SHOW_PLACEHOLDER_FLAGS && <span className={s.hubFlag}>Placeholder photo</span>}
                    </>
                  )}
                </div>
                <div className={s.projBody} style={{ gap: 10 }}>
                  <h3 className={s.offerH}>{title}</h3>
                  <p className={s.offerP}>{p.text}</p>
                  <Link href={p.href} className={home.link} style={{ borderBottom: "1px solid var(--brand-primary)", alignSelf: "flex-start" }}>
                    Explore {title} <Icon name="arrow-right" size={16} />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Band>

      {projects.length > 0 && (
      <Band id="proj-h" tint>
        <div data-reveal="1" className={home.head} style={{ marginBottom: "clamp(36px,4vw,56px)" }}>
          <div style={{ maxWidth: 640 }}>
            <div className={home.eyebrow}>Our work</div>
            <h2 id="proj-h" className={home.h2}>Recent projects in {area.full}.</h2>
          </div>
          <Link href="/projects/" className={home.link} style={{ borderBottom: "1px solid var(--brand-primary)" }}>
            View all projects <Icon name="arrow-right" size={16} />
          </Link>
        </div>
        {SHOW_PLACEHOLDER_FLAGS && !usingRealProjects && (
          <p style={{ margin: "0 0 24px" }}>
            <Flag>Placeholder: replace sample projects with real {key} installs</Flag>
          </p>
        )}
        <ul className={s.projGrid}>
          {projects.map((p) => (
            <li key={`${p.city}-${p.caption}`} data-reveal="1">
              <article className={s.projCard}>
                <div
                  role="img"
                  aria-label={p.alt ?? `${p.product} in a ${p.room.toLowerCase().replace(/s$/, "")} in ${p.city}${p.img || p.imgUrl ? "" : " (placeholder photo)"}`}
                  className={s.projImg}
                  style={{ background: "var(--mb-gray-100)" }}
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
                <div className={s.projBody}>
                  <div className={s.projMeta}>{p.city} · {p.product}</div>
                  <h3 className={s.projH}>{p.short ?? p.caption}</h3>
                  {p.text && <p className={s.projP}>{p.text}</p>}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Band>
      )}

      <PageFaq path={`/service-areas/${area.slug}/`} heading={`${key} questions.`} items={faq} />
      <JsonLd data={countyServiceLd(area)} />
      <RelatedLinks
        items={[
          ...others.map((o) => ({
            title: o.full,
            text: `Custom shutters and shades in ${joinList(o.cities.slice(0, 3))} and more.`,
            href: `/service-areas/${o.slug}/`,
            label: `View ${o.full} service area`,
          })),
          { title: "Our Projects", text: "See recent installations across Miami-Dade, Broward and Palm Beach.", href: "/projects/", label: "View Our Projects" },
        ]}
      />
      <ContactSection />
      <Motion />
    </main>
  );
}
