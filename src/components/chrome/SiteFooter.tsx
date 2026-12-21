import Image from "next/image";
import Link from "next/link";
import {
  DIBRAND_CREDIT,
  EMAIL,
  LOCATION,
  PHONE_DISPLAY,
  PHONE_TEL,
  SOCIAL,
} from "@/config/site";
import { FOOTER_COMPANY, FOOTER_COUNTIES, FOOTER_PRODUCTS } from "@/config/nav";
import { Icon } from "../Icon";
import { loadHours } from "@/lib/content";
import styles from "./SiteFooter.module.css";


const socials = [
  { label: "Instagram", icon: "instagram", href: SOCIAL.instagram },
  { label: "Facebook", icon: "facebook", href: SOCIAL.facebook },
  { label: "YouTube", icon: "youtube", href: SOCIAL.youtube },
] as const;

export async function SiteFooter() {
  const hoursLines = (await loadHours()).map((h) => (h.opens ? `${h.label}: ${h.opens} to ${h.closes}` : `${h.label}: Closed`));
  return (
    <footer className={styles.footer}>
      <div className={styles.wrap}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Image
              src="/brand/logo.png"
              alt="Miami Blinds"
              width={420}
              height={91}
              className={styles.logo}
            />
            <p className={styles.tagline}>Style and service for every budget</p>
            <div className={styles.socials}>
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${s.label} (opens in a new tab)`}
                  className={styles.social}
                >
                  <Icon name={s.icon} size={18} />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer: products">
            <h3 className={styles.h}>Products</h3>
            <ul className={styles.list}>
              {FOOTER_PRODUCTS.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className={styles.link}>
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/products/" className={styles.linkStrong}>
                  View all products <Icon name="arrow-right" size={14} />
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Footer: company">
            <h3 className={styles.h}>Company</h3>
            <ul className={styles.list}>
              {FOOTER_COMPANY.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className={styles.link}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className={styles.h}>Contact</h3>
            <ul className={styles.contact}>
              <li>
                <Icon name="phone" size={18} style={{ color: "var(--mb-blue-200)", marginTop: 3 }} />
                <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
              </li>
              <li>
                <Icon name="mail" size={18} style={{ color: "var(--mb-blue-200)", marginTop: 3 }} />
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
              <li>
                <Icon name="map-pin" size={18} style={{ color: "var(--mb-blue-200)", marginTop: 3 }} />
                <span>{LOCATION}</span>
              </li>
              <li>
                <Icon name="clock" size={18} style={{ color: "var(--mb-blue-200)", marginTop: 3 }} />
                <span className={styles.hours}>
                  {hoursLines.map((h) => (
                    <span key={h}>{h}</span>
                  ))}
                </span>
              </li>
            </ul>
          </div>

          <nav aria-label="Footer: service areas">
            <h3 className={styles.h}>Service Areas</h3>
            <ul className={styles.list}>
              {FOOTER_COUNTIES.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className={styles.link}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} Miami Blinds. All rights reserved.</span>
          <span>
            Website by{" "}
            <a href={DIBRAND_CREDIT.href} target="_blank" rel="noopener" className={styles.credit}>
              Dibrand<span className={styles.sr}> (opens in a new tab)</span>
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
