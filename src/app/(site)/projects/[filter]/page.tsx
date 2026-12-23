import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProjectsPage } from "@/components/page/ProjectsPage";
import { PRODUCT_PAGES, ROOMS } from "@/config/routes";
import { SITE_NAME } from "@/config/site";
import { OG_IMAGE, robotsFor } from "@/lib/metadata";
import { loadProjects } from "@/lib/content";

/** Single-filter project pages (by product or by room). Combinations are not routed. */
export const dynamicParams = false;

const FILTERS = [
  ...PRODUCT_PAGES.map((p) => ({ slug: p.slug, name: p.name })),
  ...ROOMS.map((r) => ({ slug: r.slug, name: r.name })),
];

export function generateStaticParams() {
  return FILTERS.map((f) => ({ filter: f.slug }));
}

type Props = { params: Promise<{ filter: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { filter } = await params;
  const match = FILTERS.find((f) => f.slug === filter);
  if (!match) return {};
  const isRoom = ROOMS.some((r) => r.slug === filter);
  // An empty room page (no project yet) is not indexed.
  const hasProjects = !isRoom || (await loadProjects()).some((p) => p.room === match.name);
  const title = isRoom ? `${match.name} Window Treatments: Our Projects` : `${match.name} Projects in South Florida`;
  const description = isRoom
    ? `See ${match.name.toLowerCase()} we have fitted with custom shades, shutters and blinds across Miami-Dade, Broward and Palm Beach.`
    : `See ${match.name.toLowerCase()} installed by Miami Blinds in homes across Miami-Dade, Broward and Palm Beach. Free in-home consultation.`;
  return {
    title,
    description,
    alternates: { canonical: `/projects/${filter}/` },
    robots: robotsFor(hasProjects),
    openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US", url: `/projects/${filter}/`, title: `${title} | ${SITE_NAME}`, description, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title: `${title} | ${SITE_NAME}`, description, images: [OG_IMAGE.url] },
  };
}

export default async function ProjectsFilterPage({ params }: Props) {
  const { filter } = await params;
  const match = FILTERS.find((f) => f.slug === filter);
  if (!match) notFound();
  return <ProjectsPage filter={filter} />;
}
