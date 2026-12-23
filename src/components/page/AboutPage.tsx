import Image from "next/image";
import Link from "next/link";
import { Icon } from "../Icon";
import type { IconName } from "../icon-paths";
import { ContactSection } from "../home/ContactSection";
import { Motion } from "../home/Motion";
import home from "../home/Home.module.css";
import { Button } from "../ui/Button";
import { Breadcrumbs } from "./Breadcrumbs";
import { PageHero } from "./PageHero";
import { Band, IconGrid, SplitHead, StepsSection, type IconItem } from "./ProductSections";
import { JsonLd, personLd } from "@/lib/jsonld";
import { PHONE_DISPLAY, PHONE_TEL } from "@/config/site";
import { AREAS } from "@/content/areas";
import s from "./Page.module.css";

const COUNTY_PHOTO: Record<string, { src: string; alt: string }> = {
  broward: { src: "/images/broward-county-aerial.jpg", alt: "Aerial view of the Fort Lauderdale beachfront and waterway" },
  "miami-dade": { src: "/images/miami-dade-county-ocean-drive.jpg", alt: "Ocean Drive in Miami Beach at dusk with Art Deco hotels and palm trees" },
  "palm-beach": { src: "/images/palm-beach-county-jupiter-lighthouse.jpg", alt: "Jupiter Inlet Lighthouse on the Palm Beach County coast" },
};

const PROMISES: { icon: IconName; title: string; text: string }[] = [
  { icon: "house", title: "Free in-home consultation", text: "We visit your home, listen to your goals and bring samples to see in your own light." },
  { icon: "ruler", title: "Custom made to your exact windows", text: "Every piece is made to the exact size of your openings." },
  { icon: "drill", title: "Installed by our own team", text: "Professional installers measure and install every piece with care." },
];

const BENEFITS: IconItem[] = [
  { icon: "sun", title: "UV Protection", text: "Help protect floors, art and furniture from fading." },
  { icon: "thermometer", title: "Heat Reduction", text: "Keep rooms cooler through the hottest hours." },
  { icon: "eye", title: "Glare Control", text: "Comfortable screens and a clear view, all day." },
  { icon: "leaf", title: "Energy Efficiency", text: "Less heat in means less work for your A/C." },
  { icon: "gem", title: "Modern, Elegant Look", text: "Clean lines and fabrics that suit any interior." },
  { icon: "shield-check", title: "Durable & Reliable", text: "Quality materials built for South Florida living." },
  { icon: "wifi", title: "Smart Home Ready", text: "Motorized options that work with your smart home." },
  { icon: "eye-off", title: "Privacy on Demand", text: "Go from open to private in a single touch." },
];

const PRODUCTS = [
  { title: "Plantation Shutters", href: "/plantation-shutters/" },
  { title: "Roller Shades", href: "/roller-shades/" },
  { title: "Motorized Shades", href: "/motorized-shades/" },
  { title: "Wood and Faux-Wood Blinds", href: "/wood-faux-wood-blinds/" },
];

export function AboutPage() {
  return (
    <main id="main">
      <JsonLd data={personLd()} />
      <Breadcrumbs page="About" />
      <PageHero
        eyebrow="About"
        heading="About Miami Blinds"
        intro="Style and service for every budget."
        primary={{ label: "Book Free In-Home Consultation", href: "/contact/" }}
        secondary={{ label: "View Our Work", href: "/projects/" }}
        image="/images/projects/plantation-shutters-tv-wall-shutters-plant-living-room.jpg"
        imageAlt="Plantation shutters on two windows flanking a TV wall in a bright living room"
        imageLabel="About photo"
      />

      <section aria-labelledby="sergio-h" className={home.blue} style={{ padding: "clamp(64px,8vw,112px) 0" }}>
        <div className={`${home.wrap} ${s.abSplit}`}>
          <div data-reveal="1" className={s.abMedia}>
            <Image
              src="/images/sergio-vigliola-shirt.jpg"
              alt="Sergio Vigliola, owner and installer of Miami Blinds, standing in a room with plantation shutters"
              width={1200}
              height={1500}
              sizes="(min-width: 900px) 600px, 100vw"
              className={s.abPortrait}
            />
          </div>
          <div data-reveal="1">
            <div className={home.eyebrow}>Meet Sergio</div>
            <h2 id="sergio-h" className={home.h2}>The owner and installer behind Miami Blinds.</h2>
            <div className={s.abStory}>
              <p>Hi neighbors, I&apos;m Sergio, the owner and installer behind Miami Blinds in Coral Springs.</p>
              <p>My favorite part of the job is seeing how much a room can change when the light feels right and you have the privacy you need.</p>
              <p>I bring samples to your home so you can see how different shutters, shades, and blinds look in your own light. I&apos;ll help you choose what works for your home, then my team and I take care of the measuring and installation.</p>
              <p>If you already have blinds or shutters that need a repair, I&apos;m happy to take a look.</p>
            </div>
            <div className={s.sign}>Sergio Vigliola, Owner</div>
            <div className={s.abCtas}>
              <Button href="/contact/" size="lg">Book Free In-Home Consultation</Button>
              <a href={PHONE_TEL} className={home.link} style={{ borderBottom: "1px solid var(--brand-primary)" }}>
                <Icon name="phone" size={16} /> Call {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="promise-h" style={{ padding: "clamp(64px,8vw,112px) 0", background: "#fff" }}>
        <div className={`${home.wrap} ${s.abSplit}`} style={{ alignItems: "start" }}>
          <div data-reveal="1">
            <div className={home.eyebrow}>Our promise</div>
            <h2 id="promise-h" className={home.h2}>Made for your home, from first visit to finished room.</h2>
            <p className={home.lead} style={{ margin: "24px 0 0", maxWidth: 520 }}>
              We start in your home, with samples you can see in your own light. We measure every window precisely, make each piece to fit, and install it with our own team.
            </p>
          </div>
          <ul className={s.promiseList}>
            {PROMISES.map((h) => (
              <li key={h.title} data-reveal="1" className={s.promiseItem}>
                <span className={home.benefitIcon} style={{ background: "var(--mb-blue-50)", flex: "none" }}><Icon name={h.icon} size={26} /></span>
                <div>
                  <h3 className={s.promiseH}>{h.title}</h3>
                  <p className={home.benefitP} style={{ margin: "10px 0 0" }}>{h.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Band id="why-h" tint>
        <SplitHead
          eyebrow="Why Miami Blinds"
          id="why-h"
          heading="Designed for the Florida sun."
          text="Our shades and shutters do more than look good. They protect your floors and furniture, keep rooms cooler and put light and privacy in your hands."
        />
        <IconGrid items={BENEFITS} />
      </Band>

      <StepsSection tint={false} eyebrow="How We Work" cta />

      <Band id="where-h" tint>
        <div data-reveal="1" className={home.head} style={{ marginBottom: "clamp(36px,4vw,56px)" }}>
          <div style={{ maxWidth: 640 }}>
            <div className={home.eyebrow}>Where We Work</div>
            <h2 id="where-h" className={home.h2}>Proudly serving South Florida.</h2>
          </div>
          <Link href="/service-areas/" className={home.link} style={{ borderBottom: "1px solid var(--brand-primary)" }}>
            View all service areas <Icon name="arrow-right" size={16} />
          </Link>
        </div>
        <ul className={s.countyGrid}>
          {AREAS.map((c) => {
            const photo = COUNTY_PHOTO[c.slug];
            return (
            <li key={c.slug} data-reveal="1" style={{ display: "flex" }}>
              <article className={s.countyCard}>
                {photo && (
                  <div className={s.countyImg}>
                    <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 900px) 380px, 100vw" style={{ objectFit: "cover" }} />
                  </div>
                )}
                <h3 className={s.countyCardH}>{c.short}</h3>
                <p className={home.benefitP} style={{ flex: 1, lineHeight: 1.7 }}>{c.cities.join(", ")}</p>
                <Link href={`/service-areas/${c.slug}/`} className={s.countyLink}>
                  Explore {c.short} County <Icon name="arrow-right" size={16} />
                </Link>
              </article>
            </li>
            );
          })}
        </ul>
      </Band>

      <Band id="prod-h">
        <div data-reveal="1" className={home.head} style={{ marginBottom: "clamp(28px,3vw,40px)" }}>
          <div style={{ maxWidth: 640 }}>
            <div className={home.eyebrow}>Our Products</div>
            <h2 id="prod-h" className={home.h2}>Shutters, shades and blinds.</h2>
          </div>
          <Link href="/products/" className={home.link} style={{ borderBottom: "1px solid var(--brand-primary)" }}>
            View all products <Icon name="arrow-right" size={16} />
          </Link>
        </div>
        <ul className={s.prodStrip}>
          {PRODUCTS.map((p) => (
            <li key={p.title} data-reveal="1" style={{ display: "flex" }}>
              <Link href={p.href} aria-label={`Explore ${p.title}`} className={s.prodLink}>
                <span>{p.title}</span>
                <span style={{ color: "var(--brand-primary)", display: "flex", flex: "none" }}><Icon name="arrow-right" size={18} /></span>
              </Link>
            </li>
          ))}
        </ul>
      </Band>
      <ContactSection product="Not sure yet" />
      <Motion />
    </main>
  );
}
