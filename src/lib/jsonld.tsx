import { CATALOG, type ProductName } from "@/content/products";
import { AREAS } from "@/content/areas";
import { EMAIL, HOURS, PHONE_SCHEMA, SITE_NAME, SITE_URL, SOCIAL } from "@/config/site";
import { PRODUCT_PAGES } from "@/config/routes";

/** Stable @ids so every page can point at the same business and person. */
export const BUSINESS_ID = `${SITE_URL}/#business`;
export const PERSON_ID = `${SITE_URL}/about/#sergio`;

export function JsonLd({ data }: { data: object }) {
  // "<" is escaped so no value can close the script tag.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;
const to24 = (t: string) => {
  const [hm, ap] = t.split(" ");
  const [h = "0", m = "00"] = (hm ?? "").split(":");
  const hh = (Number(h) % 12) + (ap === "PM" ? 12 : 0);
  return `${String(hh).padStart(2, "0")}:${m}`;
};
const DAY_SETS: Record<string, readonly string[]> = {
  "Monday to Friday": DAYS.slice(0, 5),
  Saturday: ["Saturday"],
  Sunday: ["Sunday"],
};

const county = (a: (typeof AREAS)[number]) => ({ "@type": "AdministrativeArea", name: a.full, containedInPlace: { "@type": "State", name: "Florida" } });

/** LocalBusiness: no street address on purpose (the owner works from home). Sunday closed is simply not listed. */
export function businessLd(hours: { label: string; opens: string | null; closes: string | null }[] = HOURS as never) {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": BUSINESS_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/brand/logo.png`,
    image: `${SITE_URL}/brand/logo.png`,
    description:
      "Custom plantation shutters, shades and blinds, measured, made and installed by our own team in Miami-Dade, Broward and Palm Beach. Free in-home consultation.",
    telephone: PHONE_SCHEMA,
    email: EMAIL,
    address: { "@type": "PostalAddress", addressLocality: "Coral Springs", addressRegion: "FL", addressCountry: "US" },
    areaServed: [
      ...AREAS.map((a) => ({ ...county(a), containsPlace: a.cities.map((c) => ({ "@type": "City", name: c })) })),
    ],
    knowsAbout: ["Plantation shutters", "Roller shades", "Motorized shades", "Zebra shades", "Cellular shades", "Roman shades", "Wood and faux-wood blinds"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Custom shutters, shades and blinds",
      itemListElement: PRODUCT_PAGES.map((p) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: p.name, url: `${SITE_URL}/${p.slug}/` },
      })),
    },
    openingHoursSpecification: hours.filter((h) => h.opens && h.closes).map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: DAY_SETS[h.label] ?? [h.label],
      opens: to24(h.opens as string),
      closes: to24(h.closes as string),
    })),
    sameAs: Object.values(SOCIAL),
    founder: { "@id": PERSON_ID },
  };
}

export function websiteLd() {
  return { "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: SITE_NAME, publisher: { "@id": BUSINESS_ID }, inLanguage: "en-US" };
}

export function personLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Sergio Vigliola",
    jobTitle: "Owner and installer",
    worksFor: { "@id": BUSINESS_ID },
    image: `${SITE_URL}/images/sergio-vigliola-shirt.jpg`,
    url: `${SITE_URL}/about/`,
  };
}

export function serviceLd(name: string, path: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${name} in South Florida`,
    serviceType: name,
    description,
    url: `${SITE_URL}${path}`,
    provider: { "@id": BUSINESS_ID },
    areaServed: AREAS.map(county),
  };
}

export function productServiceLd(name: string) {
  const slug = PRODUCT_PAGES.find((p) => p.name === name)?.slug;
  const text = (CATALOG as Record<string, { text: string }>)[name as ProductName]?.text ?? "";
  return serviceLd(name, `/${slug ?? ""}/`, `Custom ${name.toLowerCase()}, measured, made and installed by our own team. ${text}`.trim());
}

export function countyServiceLd(a: (typeof AREAS)[number]) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Custom shutters, shades and blinds in ${a.full}`,
    serviceType: "Window treatment sales, measuring and installation",
    url: `${SITE_URL}/service-areas/${a.slug}/`,
    provider: { "@id": BUSINESS_ID },
    areaServed: { ...county(a), containsPlace: a.cities.map((c) => ({ "@type": "City", name: c })) },
  };
}
