import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { PRODUCT_PAGES, ROOMS } from "@/config/routes";
import { SITE_NAME } from "@/config/site";
import { robotsFor } from "@/lib/metadata";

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
  return {
    title: `${match.name} Projects`,
    description: `${match.name} projects installed by Miami Blinds in South Florida.`,
    alternates: { canonical: `/projects/${filter}/` },
    robots: robotsFor(true),
    openGraph: { siteName: SITE_NAME, url: `/projects/${filter}/` },
  };
}

export default async function ProjectsFilterPage({ params }: Props) {
  const { filter } = await params;
  const match = FILTERS.find((f) => f.slug === filter);
  if (!match) notFound();
  return <PageShell title={`${match.name} Projects`} />;
}
