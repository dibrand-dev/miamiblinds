import { CATALOG } from "@/content/products";
import { AREAS } from "@/content/areas";

/** Pages that render an FAQ accordion; the admin FAQs editor offers exactly these. */
export const FAQ_PAGES: { path: string; label: string }[] = [
  ...Object.entries(CATALOG).map(([label, v]) => ({ path: v.href, label })),
  ...AREAS.map((a) => ({ path: `/service-areas/${a.slug}/`, label: `${a.full} (service area)` })),
];

export const faqPathFor = (name: string): string => (CATALOG as Record<string, { href: string }>)[name]?.href ?? "";
