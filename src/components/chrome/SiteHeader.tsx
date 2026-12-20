"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { PHONE_TEL } from "@/config/site";
import { PRODUCT_GROUPS, currentNav } from "@/config/nav";
import { Icon } from "../Icon";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const home = pathname === "/";
  const cur = currentNav(pathname);

  const [scrolled, setScrolled] = useState(false);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  // The mobile menu is tied to the page it was opened on, so navigating closes it.
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [prodPath, setProdPath] = useState<string | null>(null);
  const menu = menuPath === pathname;
  const mProd = prodPath === pathname;
  const setMenu = useCallback(
    (v: boolean | ((m: boolean) => boolean)) =>
      setMenuPath((cur) => ((typeof v === "function" ? v(cur === pathname) : v) ? pathname : null)),
    [pathname],
  );
  const setMProd = useCallback(
    (v: boolean | ((m: boolean) => boolean)) =>
      setProdPath((cur) => ((typeof v === "function" ? v(cur === pathname) : v) ? pathname : null)),
    [pathname],
  );
  const ddRef = useRef<HTMLDivElement>(null);
  const quiet = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const ddOpen = hover || focus;
  const solid = !home || scrolled || menu;
  const closeMenu = useCallback(() => setMenu(false), [setMenu]);

  const links = () =>
    ddRef.current ? Array.from(ddRef.current.querySelectorAll<HTMLElement>("[data-dd-link]")) : [];
  const trigger = () => ddRef.current?.querySelector<HTMLElement>("[data-dd-trigger]") ?? null;

  const onDdKey = (e: KeyboardEvent) => {
    const ls = links();
    const i = ls.indexOf(document.activeElement as HTMLElement);
    const t = trigger();
    if (e.key === "Escape") {
      if (!ddOpen) return;
      e.preventDefault();
      quiet.current = true;
      setHover(false);
      setFocus(false);
      t?.focus();
      setTimeout(() => {
        quiet.current = false;
      }, 80);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (i === -1) {
        setFocus(true);
        setTimeout(() => links()[0]?.focus(), 0);
      } else ls[(i + 1) % ls.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (i > 0) ls[i - 1]?.focus();
      else if (i === 0) t?.focus();
    } else if (e.key === "Home" && i > -1) {
      e.preventDefault();
      ls[0]?.focus();
    } else if (e.key === "End" && i > -1) {
      e.preventDefault();
      ls[ls.length - 1]?.focus();
    }
  };

  const navRest: { key: NavKeyRest; label: string; href: string }[] = [
    { key: "projects", label: "Projects", href: "/projects/" },
    { key: "about", label: "About", href: "/about/" },
    // Testimonials live on the homepage: an in-page anchor there.
    { key: "testimonials", label: "Testimonials", href: home ? "#testimonials" : "/#testimonials" },
    { key: "contact", label: "Contact", href: "/contact/" },
  ];
  const ctaHref = home ? "#contact" : "/contact/";

  return (
    <div className={styles.root}>
      <header
        className={styles.header}
        data-home={home}
        data-solid={solid}
        data-scrolled={scrolled}
      >
        <div className={styles.inner}>
          <Link href={home ? "#main" : "/"} aria-label="Miami Blinds, home" className={styles.logo}>
            <Image src="/brand/logo.png" alt="Miami Blinds" width={420} height={91} priority />
          </Link>

          <nav aria-label="Main" className={styles.nav}>
            <div
              ref={ddRef}
              className={styles.ddWrap}
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
              onFocus={() => {
                if (!quiet.current) setFocus(true);
              }}
              onBlur={(e) => {
                if (e.relatedTarget && ddRef.current?.contains(e.relatedTarget as Node)) return;
                setFocus(false);
              }}
              onKeyDown={onDdKey}
            >
              <Link
                href="/products/"
                data-dd-trigger="1"
                aria-haspopup="true"
                aria-expanded={ddOpen}
                aria-current={cur === "products" ? "page" : undefined}
                className={styles.navLink}
                data-active={ddOpen || cur === "products"}
              >
                Products
                <span className={styles.chev} data-open={ddOpen}>
                  <Icon name="chevron-down" size={14} />
                </span>
              </Link>

              <div className={styles.dd} data-open={ddOpen}>
                <div className={styles.ddGrid}>
                  {PRODUCT_GROUPS.map((g) => (
                    <div key={g.label}>
                      <div className={styles.ddLabel}>{g.label}</div>
                      <ul aria-label={g.label} className={styles.ddList}>
                        {g.links.map((l) => (
                          <li key={l.href}>
                            <Link href={l.href} data-dd-link="1" className={styles.ddLink}>
                              {l.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className={styles.ddFoot}>
                  <Link href="/products/" data-dd-link="1" className={styles.viewAll}>
                    View all products <Icon name="arrow-right" size={16} />
                  </Link>
                </div>
              </div>
            </div>

            {navRest.map((n) => (
              <Link
                key={n.key}
                href={n.href}
                aria-current={cur === n.key ? "page" : undefined}
                className={styles.navLink}
                data-active={cur === n.key}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <Link href={ctaHref} className={styles.cta}>
            Book Free Consultation
          </Link>

          <div className={styles.compact}>
            <a href={PHONE_TEL} aria-label="Call Miami Blinds" className={styles.iconBtn}>
              <Icon name="phone" size={20} />
            </a>
            <button
              type="button"
              aria-label={menu ? "Close menu" : "Open menu"}
              aria-expanded={menu}
              onClick={() => setMenu((m) => !m)}
              className={styles.iconBtn}
            >
              <Icon name={menu ? "x" : "menu"} size={24} />
            </button>
          </div>
        </div>
      </header>

      <div
        className={styles.menu}
        data-open={menu}
        onKeyDown={(e) => {
          if (e.key === "Escape" && menu) {
            e.preventDefault();
            closeMenu();
          }
        }}
      >
        <nav aria-label="Mobile" className={styles.mNav}>
          <div className={styles.mRow}>
            <Link
              href="/products/"
              onClick={closeMenu}
              aria-current={cur === "products" ? "page" : undefined}
              className={styles.mTop}
              data-active={cur === "products"}
            >
              Products
            </Link>
            <button
              type="button"
              aria-expanded={mProd}
              aria-label="Products submenu"
              onClick={() => setMProd((v) => !v)}
              className={styles.mToggle}
            >
              <span className={styles.chev} data-open={mProd}>
                <Icon name="chevron-down" size={22} />
              </span>
            </button>
          </div>
          <div className={styles.mSub} data-open={mProd}>
            <div className={styles.mSubClip}>
              <div className={styles.mSubBody}>
                {PRODUCT_GROUPS.map((g) => (
                  <div key={g.label} className={styles.mGroup}>
                    <div className={styles.ddLabelPlain}>{g.label}</div>
                    <ul aria-label={g.label} className={styles.mList}>
                      {g.links.map((l) => (
                        <li key={l.href}>
                          <Link href={l.href} onClick={closeMenu} className={styles.mLink}>
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <Link href="/products/" onClick={closeMenu} className={styles.mViewAll}>
                  View all products <Icon name="arrow-right" size={16} />
                </Link>
              </div>
            </div>
          </div>

          {navRest.map((n) => (
            <Link
              key={n.key}
              href={n.href}
              onClick={closeMenu}
              aria-current={cur === n.key ? "page" : undefined}
              className={styles.mTop2}
              data-active={cur === n.key}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className={styles.mCta}>
          <Link href={ctaHref} onClick={closeMenu} className={styles.ctaBig}>
            Book Free Consultation
          </Link>
        </div>
      </div>
    </div>
  );
}

type NavKeyRest = "projects" | "about" | "testimonials" | "contact";
