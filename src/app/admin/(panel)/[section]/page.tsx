import { notFound } from "next/navigation";
import { NAV } from "../nav";

export default async function SoonPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const item = NAV.find((n) => n.key === section);
  if (!item || ["dashboard", "inquiries", "projects", "testimonials", "faqs", "offer", "fabrics", "colors", "contact", "seo", "videos"].includes(section)) notFound();
  return (
    <div className="pg">
      <h1 className="ad-h1">{item.label}</h1>
      <p className="pg-sub">This section is coming soon.</p>
      <div className="il empty-s">
        <div className="row-t">Not available yet</div>
        <div className="sec">It will be enabled in the next update.</div>
      </div>
    </div>
  );
}
