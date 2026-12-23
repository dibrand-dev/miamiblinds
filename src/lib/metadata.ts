import type { Metadata } from "next";
import { SITE_INDEXABLE, SITE_NAME } from "@/config/site";
import { findRoute, type RouteDef } from "@/config/routes";
import { getSeoRows } from "@/lib/content";

/** Default social/AI preview image (1200x630). Absolute against metadataBase at render time. */
export const OG_IMAGE = { url: "/images/og-default.jpg", width: 1200, height: 630, alt: "Custom shades and shutters in a bright South Florida home | Miami Blinds" };

export function robotsFor(indexable: boolean): Metadata["robots"] {
  // Global switch: nothing is indexable until the cutover.
  const allowed = SITE_INDEXABLE && indexable;
  return allowed
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true };
}

export function metadataFor(route: RouteDef): Metadata {
  const title = route.skipTitleTemplate
    ? { absolute: route.title }
    : route.title;
  return {
    title,
    description: route.description,
    alternates: { canonical: route.path },
    robots: robotsFor(route.indexable),
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      url: route.path,
      title: route.skipTitleTemplate ? route.title : `${route.title} | ${SITE_NAME}`,
      description: route.description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: route.skipTitleTemplate ? route.title : `${route.title} | ${SITE_NAME}`,
      description: route.description,
      images: [OG_IMAGE.url],
    },
  };
}

export function metadataForPath(path: string): Metadata {
  return metadataFor(findRoute(path));
}

/** Metadata for a route, with the title and description set in the admin (SEO metadata) when there are any. */
export async function seoMetadata(route: RouteDef): Promise<Metadata> {
  const row = (await getSeoRows()).find((r) => r.path === route.path);
  return metadataFor({ ...route, title: row?.title || route.title, description: row?.description || route.description });
}
