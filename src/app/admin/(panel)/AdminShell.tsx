/* eslint-disable @next/next/no-img-element -- fixed brand logo in the admin chrome */
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { createClient } from "@/lib/supabase/browser";
import { NAV, hrefFor } from "./nav";

function keyOf(path: string) {
  const m = path.match(/^\/admin\/?([^/]*)/);
  return m && m[1] ? m[1] : "dashboard";
}

export default function AdminShell({ email, newCount, children }: { email: string; newCount: number; children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [drawer, setDrawer] = useState(false);
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const key = keyOf(pathname);
  const title = key === "account" ? "My account" : (NAV.find((n) => n.key === key)?.label ?? "Dashboard");
  const initials = email.slice(0, 2).toUpperCase();
  const name = email.split("@")[0] ?? email;

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setDrawer(false), 0);
    return () => clearTimeout(t);
  }, [pathname]);

  async function signOut() {
    await createClient().auth.signOut();
    router.replace("/admin/login/");
    router.refresh();
  }

  return (
    <>
      <a className="skip" href="#ad-main">Skip to content</a>
      <aside className={drawer ? "sb sb-open" : "sb"} id="ad-sb" aria-label="Sidebar">
        <div className="sb-logo">
          <span className="sb-logo-full"><img src="/brand/logo.png" alt="Miami Blinds" /></span>
          <span className="sb-mark"><img src="/brand/logo.png" alt="Miami Blinds" /></span>
        </div>
        <nav aria-label="Main">
          <ul className="nav-ul">
            {NAV.map((n) => {
              const on = n.key === key;
              const badge = n.key === "inquiries" && newCount > 0;
              return (
                <li key={n.key}>
                  {n.cap && (<><div className="nav-cap">{n.cap}</div><div className="nav-sep" /></>)}
                  <Link href={hrefFor(n.key)} className={on ? "nav-i nav-on" : "nav-i"} aria-current={on ? "page" : undefined} title={n.label}>
                    <span className="nav-ic"><Icon name={n.icon} size={20} /></span>
                    <span className="nav-l">{n.label}</span>
                    {badge && <span className="nav-b" role="img" aria-label={`${newCount} new ${newCount === 1 ? "inquiry" : "inquiries"}`}>{newCount}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
      {drawer && <div className="scrim" onClick={() => setDrawer(false)} />}
      <div className="main">
        <header className={scrolled ? "tb tb-on" : "tb"}>
          <button type="button" className="ico-btn tb-menu" aria-label="Open menu" aria-expanded={drawer} aria-controls="ad-sb" onClick={() => setDrawer((d) => !d)}>
            <Icon name="menu" size={22} />
          </button>
          <div className="tb-title">{title}</div>
          <div className="tb-sp" />
          <a className="tb-link" href="/" target="_blank" rel="noopener">View website<Icon name="arrow-right" size={16} /></a>
          <div className="um">
            <button type="button" className="um-btn" aria-haspopup="menu" aria-expanded={menu} aria-label={`Account menu for ${email}`} onClick={() => setMenu((m) => !m)}>
              <span className="av" aria-hidden="true">{initials}</span>
              <span className="um-n">{name}</span>
              <span className="um-chev" style={{ display: "inline-flex", color: "#8E8E93" }}><Icon name="chevron-down" size={16} /></span>
            </button>
            {menu && (
              <>
                <div className="menu-scrim" onClick={() => setMenu(false)} />
                <div className="menu" role="menu" aria-label="Account">
                  <div className="menu-h"><div className="row-t">{name}</div><div className="sec">{email}</div></div>
                  <Link href="/admin/account/" role="menuitem" className="menu-i" style={{ color: "inherit", textDecoration: "none" }} onClick={() => setMenu(false)}><Icon name="shield-check" size={18} />Change password</Link>
                  <button type="button" role="menuitem" className="menu-i menu-d" onClick={signOut}><Icon name="power" size={18} />Sign out</button>
                </div>
              </>
            )}
          </div>
        </header>
        <main className="ct" id="ad-main">{children}</main>
      </div>
    </>
  );
}
