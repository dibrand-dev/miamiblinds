import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProjectsPage } from "@/components/page/ProjectsPage";
import { PER_PAGE, PROJECTS } from "@/content/projects";
import { loadProjects } from "@/lib/content";
import { robotsFor } from "@/lib/metadata";

/** Pagination of /projects/ (12 per page). Page 1 is /projects/. Sample data for now; the real count comes from the database. */
export const dynamicParams = true;

export function generateStaticParams() {
  const pages = Math.ceil(PROJECTS.length / PER_PAGE);
  return Array.from({ length: Math.max(0, pages - 1) }, (_, i) => ({ page: String(i + 2) }));
}

type Props = { params: Promise<{ page: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await params;
  return {
    title: `Our Projects, page ${page}`,
    alternates: { canonical: `/projects/page/${page}/` },
    robots: robotsFor(true),
  };
}

export default async function ProjectsPaginated({ params }: Props) {
  const { page } = await params;
  const n = Number(page);
  if (!Number.isInteger(n) || n < 2 || n > Math.ceil((await loadProjects()).length / PER_PAGE)) notFound();
  return <ProjectsPage page={n} />;
}
