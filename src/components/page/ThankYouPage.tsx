import Link from "next/link";
import { Icon } from "../Icon";
import { Motion } from "../home/Motion";
import home from "../home/Home.module.css";
import { ADS_ID, ADS_LABEL, GA_ID, PHONE_DISPLAY, PHONE_TEL } from "@/config/site";
import s from "./Page.module.css";
import { LeadEvent } from "../chrome/Analytics";

const LINKS = [
  { label: "Plantation Shutters", href: "/plantation-shutters/" },
  { label: "Roller Shades", href: "/roller-shades/" },
  { label: "Motorized Shades", href: "/motorized-shades/" },
];

export function ThankYouPage() {
  return (
    <main id="main">
      <LeadEvent gaId={GA_ID} adsId={ADS_ID} adsLabel={ADS_LABEL} />
      <section aria-labelledby="ty-h" style={{ padding: "clamp(140px,16vw,220px) 0 clamp(80px,10vw,144px)" }}>
        <div data-reveal="1" className={s.tyBox}>
          <span className={s.tyIcon}><Icon name="check" size={32} /></span>
          <div className={home.eyebrow}>Request received</div>
          <h1 id="ty-h" className={s.tyH}>Thank you. We will contact you as soon as possible.</h1>
          <p style={{ margin: "28px 0 0", fontSize: 18, lineHeight: 1.6, color: "var(--fg-2)" }}>
            Prefer to talk now? Call us at{" "}
            <a href={PHONE_TEL} style={{ fontWeight: 600, color: "var(--brand-primary)", textDecoration: "none", whiteSpace: "nowrap" }}>{PHONE_DISPLAY}</a>.
          </p>
          <Link href="/" className={s.waBtn} style={{ marginTop: 40 }}>Go to homepage</Link>
          <nav aria-label="Explore our products" className={s.tyNav}>
            <h2 className={s.tyNavH}>While you wait</h2>
            <ul className={s.tyLinks}>
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={home.link} style={{ borderBottom: "1px solid var(--brand-primary)" }}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
      <Motion />
    </main>
  );
}
