import Image from "next/image";
import Link from "next/link";
import { Icon } from "../Icon";
import type { IconName } from "../icon-paths";
import { Button } from "../ui/Button";
import { loadOffer } from "@/lib/content";
import { SHOW_PLACEHOLDER_FLAGS } from "@/config/placeholders";
import s from "./Home.module.css";

const img = (n: string) => (n.startsWith("/") ? n : `/images/sample/${n}.png`);

function Flag({ children }: { children: string }) {
  return SHOW_PLACEHOLDER_FLAGS ? <span className={s.flag}>{children}</span> : null;
}

const TRUST: { icon: IconName; label: string }[] = [
  { icon: "house", label: "Free In-Home Consultation" },
  { icon: "pencil-ruler", label: "Custom Made" },
  { icon: "map-pin", label: "Serving Dade | Broward | Palm Beach" },
  { icon: "sun", label: "South Florida's Window Treatment Experts" },
];

export function TrustBar() {
  return (
    <section aria-label="Why homeowners choose us" className={s.trust}>
      <ul className={s.trustGrid}>
        {TRUST.map((t) => (
          <li key={t.label} className={s.trustItem}>
            <Icon name={t.icon} size={30} />
            <span className={s.trustLabel}>{t.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

const fmtDate = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

/** Shows only while an offer is active in the admin and its end date has not passed. */
export async function Offer() {
  const o = await loadOffer();
  if (!o) return null;
  return (
    <section id="offer" aria-label="Featured offer" className={s.offerWrap}>
      <div data-reveal="1" className={s.offer}>
        <div className={s.offerImg}>
          <Image
            src={o.image ?? img("motorized")}
            alt={o.alt || o.title}
            fill
            sizes="(min-width: 900px) 600px, 100vw"
          />
        </div>
        <div className={s.offerBody}>
          {o.eyebrow && <div className={`${s.eyebrow} ${s.eyebrowLight}`} style={{ margin: 0 }}>{o.eyebrow}</div>}
          <h2 className={s.offerH}>{o.title}</h2>
          {(o.badge || o.endsOn) && (
            <div style={{ display: "flex", alignItems: "baseline", gap: 18, flexWrap: "wrap" }}>
              {o.badge && <span className={s.offerBadge}>{o.badge}</span>}
              {o.endsOn && <span className={s.offerEnds}>Through {fmtDate(o.endsOn)}</span>}
            </div>
          )}
          {o.body && <p className={s.offerP}>{o.body}</p>}
          <div style={{ marginTop: 8 }}>
            <Button href="#contact" variant="inverse">
              {o.button || "Claim the offer"}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

const COLLECTIONS: { title: string; text: string; img: string | null; href: string; alt: string }[] = [
  { title: "Plantation Shutters", text: "Timeless architecture for every window, with precise light control.", img: "/images/products/plantation-shutters-arched-window.jpg", href: "/plantation-shutters/", alt: "White plantation shutters fitted to an arched window and side panels in a living room" },
  { title: "Roller Shades", text: "Clean lines that cut glare and heat while keeping your view.", img: "/images/products/roller-shades-bathroom-windows.jpg", href: "/roller-shades/", alt: "Light-filtering roller shades on two bathroom windows beside a freestanding tub" },
  { title: "Motorized Shades", text: "Light and privacy at the touch of a button, a phone or your voice.", img: "/images/products/motorized-shades-sliding-doors-waterfront.jpg", href: "/motorized-shades/", alt: "Sheer motorized shades over sliding glass doors in a living room with a waterfront view" },
  { title: "Blinds", text: "Wood and faux-wood classics with easy, precise tilt control.", img: "/images/products/wood-blinds-arched-window-office.jpg", href: "/wood-faux-wood-blinds/", alt: "Wood blinds fitted to an arched window in a home office" },
];

export function Collections() {
  return (
    <section id="collections" aria-labelledby="col-h" className={s.section} style={{ scrollMarginTop: 80 }}>
      <div className={s.wrap}>
        <div data-reveal="1" className={s.head}>
          <div className={s.headCopy}>
            <div className={s.eyebrow}>The Collections</div>
            <h2 id="col-h" className={s.h2}>Made to measure, for every window.</h2>
          </div>
          <p className={s.headSide}>Every piece is custom made to your exact openings, then installed by our own team.</p>
        </div>
        <ul className={s.cards}>
          {COLLECTIONS.map((c) => (
            <li key={c.title} data-reveal="1" className={s.card}>
              <Link href={c.href} aria-label={`Explore ${c.title}`} className={s.cardImg}>
                {c.img ? (
                  <Image src={img(c.img)} alt={c.alt} fill sizes="(min-width: 1100px) 300px, (min-width: 600px) 45vw, 100vw" />
                ) : (
                  <div className={s.ph}>{c.title === "Blinds" ? "Blinds photo" : "Shutters photo"}</div>
                )}
              </Link>
              <h3 className={s.cardH}>{c.title}</h3>
              <p className={s.cardP}>{c.text}</p>
              <Link href={c.href} className={`${s.link} ${s.cardLink}`}>
                Explore <Icon name="arrow-right" size={16} />
              </Link>
              {!c.img && (
                <span style={{ alignSelf: "flex-start" }}>
                  <Flag>Placeholder photo</Flag>
                </span>
              )}
            </li>
          ))}
        </ul>
        <div data-reveal="1" className={s.center}>
          <Link href="/products/" className={s.link}>
            View all products <Icon name="arrow-right" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

const BENEFITS: { icon: IconName; title: string; text: string }[] = [
  { icon: "sun", title: "UV Protection", text: "Help protect floors, art and furniture from fading." },
  { icon: "thermometer", title: "Heat Reduction", text: "Keep rooms cooler through the hottest hours." },
  { icon: "eye", title: "Glare Control", text: "Comfortable screens and a clear view, all day." },
  { icon: "leaf", title: "Energy Efficiency", text: "Less heat in means less work for your A/C." },
  { icon: "gem", title: "Modern, Elegant Look", text: "Clean lines and fabrics that suit any interior." },
  { icon: "shield-check", title: "Durable & Reliable", text: "Quality materials built for South Florida living." },
  { icon: "wifi", title: "Smart Home Ready", text: "Motorized options that work with your smart home." },
  { icon: "eye-off", title: "Privacy on Demand", text: "Go from open to private in a single touch." },
];

export function Why() {
  return (
    <section id="why" aria-labelledby="why-h" className={`${s.section} ${s.blue}`}>
      <div className={s.wrap}>
        <div data-reveal="1" className={s.whyHead}>
          <div>
            <div className={s.eyebrow}>Why Miami Blinds</div>
            <h2 id="why-h" className={s.h2}>Designed for the Florida sun.</h2>
          </div>
          <p className={s.whyP}>
            Our shades and shutters do more than look good. They protect your floors and furniture, keep rooms cooler and put light and privacy in your hands. We also repair shutters, blinds and shades.
          </p>
        </div>
        <ul className={s.benefits}>
          {BENEFITS.map((b) => (
            <li key={b.title} data-reveal="1" className={s.benefit}>
              <span className={s.benefitIcon}>
                <Icon name={b.icon} size={26} />
              </span>
              <h3 className={s.benefitH}>{b.title}</h3>
              <p className={s.benefitP}>{b.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const STEPS: { n: string; icon: IconName; title: string; text: string }[] = [
  { n: "01", icon: "house", title: "Free In-Home Consultation", text: "We visit your home, listen to your goals and bring samples to see in your own light." },
  { n: "02", icon: "ruler", title: "Custom Design & Measurement", text: "We help you choose styles and fabrics, then measure every window precisely." },
  { n: "03", icon: "drill", title: "Expert Installation", text: "Our team installs everything cleanly and makes sure each piece works perfectly." },
  { n: "04", icon: "sun", title: "Enjoy", text: "Relax in a home with better light, comfort and privacy, every day." },
];

export function Process() {
  return (
    <section id="process" aria-labelledby="how-h" className={s.section}>
      <div className={s.wrap}>
        <div data-reveal="1" className={s.procHead}>
          <div className={s.eyebrow}>How It Works</div>
          <h2 id="how-h" className={s.h2}>From first visit to finished room.</h2>
        </div>
        <ol className={s.steps}>
          {STEPS.map((st) => (
            <li key={st.n} data-reveal="1" className={s.step}>
              <div className={s.stepRule}>
                <span className={s.dot} />
                <span className={s.rule} />
              </div>
              <div className={s.stepTop}>
                <span className={s.stepN}>{st.n}</span>
                <span className={s.stepIcon}>
                  <Icon name={st.icon} size={28} />
                </span>
              </div>
              <h3 className={s.stepH}>{st.title}</h3>
              <p className={s.benefitP}>{st.text}</p>
            </li>
          ))}
        </ol>
        <div className={s.center} style={{ marginTop: "clamp(48px,6vw,72px)" }}>
          <Button href="#contact" size="lg">
            Book Free In-Home Consultation
          </Button>
        </div>
      </div>
    </section>
  );
}

const AREAS = [
  { county: "Miami-Dade", href: "/service-areas/miami-dade/", cities: ["Miami", "Miami Beach", "Coral Gables", "Aventura", "Doral", "Kendall", "Homestead"] },
  { county: "Broward", href: "/service-areas/broward/", cities: ["Fort Lauderdale", "Hollywood", "Weston", "Pembroke Pines", "Coral Springs", "Plantation", "Pompano Beach"] },
  { county: "Palm Beach", href: "/service-areas/palm-beach/", cities: ["West Palm Beach", "Boca Raton", "Delray Beach", "Boynton Beach", "Jupiter", "Wellington", "Palm Beach Gardens"] },
] as const;

export function Areas() {
  return (
    <section id="areas" aria-labelledby="area-h" className={s.section}>
      <div className={`${s.wrap} ${s.areasGrid}`}>
        <div data-reveal="1">
          <div className={s.eyebrow}>Service Areas</div>
          <h2 id="area-h" className={s.h2}>Proudly serving South Florida.</h2>
          <p className={s.areasP}>
            We come to you anywhere in Miami-Dade, Broward and Palm Beach counties. Don&apos;t see your city? Ask us.
          </p>
        </div>
        <div className={s.counties}>
          {AREAS.map((a) => (
            <div key={a.county} data-reveal="1">
              <h3 className={s.countyH}>
                <Link href={a.href}>{a.county}</Link>
              </h3>
              <ul className={s.cities}>
                {a.cities.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          ))}
          <div data-reveal="1" className={s.allAreas}>
            <Link href="/service-areas/" className={s.link}>
              View all service areas <Icon name="arrow-right" size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
