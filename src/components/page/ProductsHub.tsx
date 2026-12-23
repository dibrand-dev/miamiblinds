import Image from "next/image";
import Link from "next/link";
import { Icon } from "../Icon";
import { ContactSection } from "../home/ContactSection";
import { Motion } from "../home/Motion";
import home from "../home/Home.module.css";
import { Button } from "../ui/Button";
import { Breadcrumbs } from "./Breadcrumbs";
import { PageHero } from "./PageHero";
import { SHOW_PLACEHOLDER_FLAGS } from "@/config/placeholders";
import { CATALOG, type ProductName } from "@/content/products";
import s from "./Page.module.css";

export function ProductsHub() {
  const names = Object.keys(CATALOG) as ProductName[];
  return (
    <main id="main">
      <Breadcrumbs page="Products" />
      <PageHero
        eyebrow="Products"
        heading="Custom Window Treatments in South Florida"
        intro="Plantation shutters, shades and blinds, custom made to your exact openings and installed by our own team."
        primary={{ label: "Book Free In-Home Consultation", href: "/contact/" }}
        secondary={{ label: "View Our Work", href: "/projects/" }}
        image="/images/waterfront-living-room-fort-lauderdale.jpg"
        imageAlt="Bright waterfront living room in South Florida with sheer roller shades over floor-to-ceiling windows"
      />
      <section aria-labelledby="grid-h" style={{ padding: "clamp(80px,10vw,144px) 0 clamp(64px,8vw,112px)" }}>
        <div className={home.wrap}>
          <div data-reveal="1" style={{ maxWidth: 680, marginBottom: "clamp(40px,5vw,64px)" }}>
            <div className={home.eyebrow}>Our Collections</div>
            <h2 id="grid-h" className={home.h2}>Find the right fit for every window.</h2>
            <p className={home.lead} style={{ margin: "20px 0 0" }}>
              Every product is custom made to your exact openings. Choose a style to see how it works.
            </p>
          </div>
          <ul className={s.hubGrid}>
            {names.map((n) => {
              const c = CATALOG[n];
              return (
                <li key={n} data-reveal="1">
                  <article className={s.hubCard}>
                    <div className={s.hubImg}>
                      {c.img ? (
                        <Image src={c.img.startsWith("/") ? c.img : `/images/sample/${c.img}.png`} alt={c.alt} fill sizes="(min-width: 1100px) 400px, 100vw" />
                      ) : (
                        <>
                          <div className={home.ph}>{n} photo</div>
                          {SHOW_PLACEHOLDER_FLAGS && <span className={s.hubFlag}>Placeholder photo</span>}
                        </>
                      )}
                    </div>
                    <div className={s.hubBody}>
                      <h3 className={s.hubH}>{n}</h3>
                      <p className={s.hubP}>{c.text}</p>
                      <Link href={c.href} className={s.hubLink}>
                        Explore {n} <Icon name="arrow-right" size={16} />
                      </Link>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <section aria-labelledby="unsure-h" className={home.blue} style={{ padding: "clamp(64px,8vw,112px) 0" }}>
        <div data-reveal="1" style={{ maxWidth: 760, margin: "0 auto", padding: "0 clamp(20px,4vw,48px)", textAlign: "center" }}>
          <div className={home.eyebrow}>Need a hand?</div>
          <h2 id="unsure-h" className={home.h2}>Not sure what you need?</h2>
          <p className={home.lead} style={{ margin: "20px auto 32px", maxWidth: 560 }}>
            Tell us about your home and your goals. We visit, bring samples to see in your own light and help you choose. The consultation is free.
          </p>
          <Button href="/contact/">Talk to Us</Button>
        </div>
      </section>
      <ContactSection />
      <Motion />
    </main>
  );
}
