import type { MetadataRoute } from "next";
import { PRODUCT_PAGES, ROOMS, STATIC_ROUTES, absoluteUrl } from "@/config/routes";
import { loadProjects } from "@/lib/content";

/** Lists only indexable canonical URLs. /thank-you/ and the panel are excluded. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await loadProjects();
  const paths = [
    ...STATIC_ROUTES.filter((r) => r.indexable).map((r) => r.path),
    // Single-filter project pages are indexable; combinations are not.
    ...PRODUCT_PAGES.map((p) => `/projects/${p.slug}/`),
    // A room page is listed only once it has a project (no empty pages in the sitemap).
    ...ROOMS.filter((r) => projects.some((p) => p.room === r.name)).map((r) => `/projects/${r.slug}/`),
  ];
  const lastModified = new Date();
  return paths.map((path) => ({ url: absoluteUrl(path), lastModified }));
}
