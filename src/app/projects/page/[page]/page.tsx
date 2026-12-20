import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { robotsFor } from "@/lib/metadata";

/** Pagination of /projects/ (12 per page). Page 1 is /projects/. TODO: real page count from the database. */
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ page: "2" }];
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
  if (!Number.isInteger(n) || n < 2) notFound();
  return <PageShell title="Our Projects" />;
}
