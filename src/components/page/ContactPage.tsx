import Image from "next/image";
import Link from "next/link";
import { Icon } from "../Icon";
import type { IconName } from "../icon-paths";
import { Motion } from "../home/Motion";
import home from "../home/Home.module.css";
import { Breadcrumbs } from "./Breadcrumbs";
import { ContactPageForm } from "./ContactPageForm";
import { PageHero } from "./PageHero";
import { loadHours } from "@/lib/content";
import { EMAIL, LOCATION, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/config/site";
import { AREAS } from "@/content/areas";
import s from "./Page.module.css";

export async function ContactPage() {
  const hoursText = (await loadHours()).map((h) => (h.opens ? `${h.label}: ${h.opens} to ${h.closes}` : `${h.label}: Closed`)).join("\n");
  const details: { icon: IconName; title: string; text: string; href?: string }[] = [
    { icon: "mail", title: "Email", text: EMAIL, href: `mailto:${EMAIL}` },
    { icon: "map-pin", title: "Location", text: LOCATION },
    { icon: "clock", title: "Business hours", text: hoursText },
  ];
  return (
    <main id="main">
      <Breadcrumbs page="Contact" />
      <PageHero
        eyebrow="Contact"
        heading="Contact Miami Blinds: Book Your Free In-Home Consultation"
        intro="Tell us about your windows and we will call you to schedule a time that works."
        primary={null}
        secondary={null}
        showMedia={false}
      />
      <section aria-labelledby="form-h" style={{ padding: "clamp(48px,6vw,88px) 0 clamp(64px,8vw,112px)" }}>
        <div className={`${home.wrap} ${s.ctGrid}`}>
          <ContactPageForm />
          <div className={s.ctInfo} data-reveal="1">
            <div className={home.eyebrow}>Contact</div>
            <h2 className={home.h2}>Talk to us directly.</h2>
            <ul className={s.ctList}>
              <li className={s.ctRow}>
                <span className={s.ctIcon}><Icon name="phone" size={20} /></span>
                <div>
                  <h3 className={s.ctH}>Phone</h3>
                  <a href={PHONE_TEL} className={s.ctLink} style={{ fontSize: 20, fontWeight: 600 }}>{PHONE_DISPLAY}</a>
                </div>
              </li>
              {details.map((d) => (
                <li key={d.title} className={s.ctRow}>
                  <span className={s.ctIcon}><Icon name={d.icon} size={20} /></span>
                  <div>
                    <h3 className={s.ctH}>{d.title}</h3>
                    {d.href ? <a href={d.href} className={s.ctLink}>{d.text}</a> : <p className={s.ctText}>{d.text}</p>}
                  </div>
                </li>
              ))}
            </ul>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener" aria-label="Chat with Miami Blinds on WhatsApp" className={s.waBtn}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/whatsapp.svg" alt="" width={22} height={22} />
              Chat with us on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="map-h" style={{ padding: "0 0 clamp(48px,6vw,80px)" }}>
        <div data-reveal="1" className={home.wrap}>
          <h2 id="map-h" className={s.ctFormH}>Service area map</h2>
          <figure style={{ margin: 0 }}>
            <div className={s.mapBox}>
              <Image
                src="/images/service-area-map.jpg"
                alt="Map of South Florida with Palm Beach, Broward and Miami-Dade counties highlighted, marking Boca Raton, Fort Lauderdale, Miami and other cities we serve"
                fill
                sizes="(min-width: 1264px) 1264px, 100vw"
                style={{ objectFit: "cover", objectPosition: "58% 58%" }}
              />
            </div>
            <figcaption style={{ marginTop: 12, fontSize: 15, lineHeight: 1.5, color: "var(--fg-2)" }}>
              Miami-Dade, Broward and Palm Beach counties.
            </figcaption>
          </figure>
        </div>
      </section>

      <section aria-label="Counties we serve" style={{ padding: "0 0 clamp(80px,10vw,144px)" }}>
        <p data-reveal="1" className={home.wrap} style={{ fontSize: 17, lineHeight: 1.7, color: "var(--fg-2)", margin: "0 auto" }}>
          We serve homes in{" "}
          {AREAS.map((a, i) => (
            <span key={a.slug}>
              <Link href={`/service-areas/${a.slug}/`} style={{ fontWeight: 600, color: "var(--brand-primary)" }}>{a.short}</Link>
              {i === 0 ? ", " : i === 1 ? " and " : ""}
            </span>
          ))}
          . See all <Link href="/service-areas/" style={{ color: "var(--brand-primary)" }}>areas we serve</Link>.
        </p>
      </section>
      <Motion />
    </main>
  );
}
