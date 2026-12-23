import type { MetadataRoute } from "next";
import { PRODUCT_PAGES, ROOMS, STATIC_ROUTES, absoluteUrl } from "@/config/routes";

/** Lists only indexable canonical URLs. /thank-you/ and the panel are excluded. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...STATIC_ROUTES.filter((r) => r.indexable).map((r) => r.path),
    // Single-filter project pages are indexable; combinations are not.
    ...PRODUCT_PAGES.map((p) => `/projects/${p.slug}/`),
    ...ROOMS.map((r) => `/projects/${r.slug}/`),
  ];
  const lastModified = new Date();
  return paths.map((path) => ({ url: absoluteUrl(path), lastModified }));
}
