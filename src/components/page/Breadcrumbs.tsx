import Link from "next/link";
import { SITE_URL } from "@/config/site";
import s from "./Page.module.css";

export type Crumb = { label: string; href: string };

/** Visible trail + BreadcrumbList JSON-LD. `parents` sit between Home and the current page. */
export function Breadcrumbs({ page, parents = [], tint = true }: { page: string; parents?: Crumb[]; tint?: boolean }) {
  const trail: { label: string; href?: string }[] = [{ label: "Home", href: "/" }, ...parents, { label: page }];
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: `${SITE_URL}${c.href}` } : {}),
    })),
  };
  return (
    <div className={`${s.crumbs} ${tint ? "" : s.crumbsWhite}`}>
      <nav aria-label="Breadcrumb" className={s.crumbsNav}>
        <ol className={s.crumbsList}>
          {trail.map((c) => (
            <li key={c.label}>
              {c.href ? (
                <>
                  <Link href={c.href}>{c.label}</Link>
                  <span aria-hidden="true" className={s.sep}>/</span>
                </>
              ) : (
                <span aria-current="page" className={s.current}>{c.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </div>
  );
}
