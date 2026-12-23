import { AREAS, joinList } from "@/content/areas";
import { PRODUCT_PAGES } from "@/config/routes";
import { EMAIL, LOCATION, PHONE_DISPLAY, SITE_NAME, SITE_URL } from "@/config/site";

/** Plain-text summary for AI assistants. Built from the same data as the pages so it never drifts. */
export const dynamic = "force-static";

export function GET() {
  const u = (p: string) => `${SITE_URL}${p}`;
  const lines = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_NAME} designs, makes and installs custom plantation shutters, shades and blinds for homes in Miami-Dade, Broward and Palm Beach counties, Florida. The owner, Sergio Vigliola, leads every measuring and installation with our own team. Free in-home consultation. Based in ${LOCATION}.`,
    "",
    "## Facts",
    `- Service area: ${AREAS.map((a) => `${a.full} (${joinList(a.cities)})`).join("; ")}.`,
    "- Hours: Monday to Friday 9:00 AM to 7:00 PM, Saturday 9:00 AM to 12:00 PM, closed Sunday.",
    `- Phone: ${PHONE_DISPLAY}`,
    `- Email: ${EMAIL}`,
    "- Current offer: Buy 1 Get 1, 40% OFF.",
    "- Estimates: free in-home consultation, then precise measuring, custom manufacturing and installation by our own team.",
    "",
    "## Products",
    ...PRODUCT_PAGES.map((p) => `- [${p.name}](${u(`/${p.slug}/`)})`),
    `- [All products](${u("/products/")})`,
    "",
    "## Service areas",
    ...AREAS.map((a) => `- [${a.full}](${u(`/service-areas/${a.slug}/`)}): ${joinList(a.cities)}`),
    "",
    "## Other pages",
    `- [Projects gallery](${u("/projects/")})`,
    `- [About ${SITE_NAME}](${u("/about/")})`,
    `- [Contact and free consultation](${u("/contact/")})`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
