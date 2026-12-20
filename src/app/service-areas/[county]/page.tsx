import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { COUNTIES, findRoute } from "@/config/routes";
import { metadataFor } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return COUNTIES.map((c) => ({ county: c.slug }));
}

type Props = { params: Promise<{ county: string }> };

export async function generateMetadata({ params }: Props) {
  const { county } = await params;
  return metadataFor(findRoute(`/service-areas/${county}/`));
}

export default async function CountyPage({ params }: Props) {
  const { county } = await params;
  const match = COUNTIES.find((c) => c.slug === county);
  if (!match) notFound();
  return <PageShell title={`Custom Shutters and Shades in ${match.name}`} />;
}
