import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProjectsPage } from "@/components/page/ProjectsPage";
import { PER_PAGE, PROJECTS } from "@/content/projects";
import { loadProjects } from "@/lib/content";
import { OG_IMAGE, robotsFor } from "@/lib/metadata";
import { SITE_NAME } from "@/config/site";

/** Pagination of /projects/ (12 per page). Page 1 is /projects/. Sample data for now; the real count comes from the database. */
export const dynamicParams = true;

export function generateStaticParams() {
  const pages = Math.ceil(PROJECTS.length / PER_PAGE);
  return Array.from({ length: Math.max(0, pages - 1) }, (_, i) => ({ page: String(i + 2) }));
}

type Props = { params: Promise<{ page: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await params;
  const title = `Window Treatment Projects in South Florida, Page ${page}`;
  const description = `Page ${page} of our custom shutters, shades and blinds projects across Miami-Dade, Broward and Palm Beach. Free in-home consultation.`;
  return {
    title,
    description,
    alternates: { canonical: `/projects/page/${page}/` },
    robots: robotsFor(true),
    openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US", url: `/projects/page/${page}/`, title: `${title} | ${SITE_NAME}`, description, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title: `${title} | ${SITE_NAME}`, description, images: [OG_IMAGE.url] },
  };
}

export default async function ProjectsPaginated({ params }: Props) {
  const { page } = await params;
  const n = Number(page);
  if (!Number.isInteger(n) || n < 2 || n > Math.ceil((await loadProjects()).length / PER_PAGE)) notFound();
  return <ProjectsPage page={n} />;
}
