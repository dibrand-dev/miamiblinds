import { notFound } from "next/navigation";
import { CountyPage as CountyView } from "@/components/page/AreasPages";
import { COUNTIES, findRoute } from "@/config/routes";
import { AREAS } from "@/content/areas";
import { seoMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return COUNTIES.map((c) => ({ county: c.slug }));
}

type Props = { params: Promise<{ county: string }> };

export async function generateMetadata({ params }: Props) {
  const { county } = await params;
  return seoMetadata(findRoute(`/service-areas/${county}/`));
}

export default async function CountyPage({ params }: Props) {
  const { county } = await params;
  const area = AREAS.find((a) => a.slug === county);
  if (!area) notFound();
  return <CountyView area={area} />;
}
