import type { Metadata } from "next";
import { SITE_INDEXABLE, SITE_NAME } from "@/config/site";
import { findRoute, type RouteDef } from "@/config/routes";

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
    },
  };
}

export function metadataForPath(path: string): Metadata {
  return metadataFor(findRoute(path));
}
