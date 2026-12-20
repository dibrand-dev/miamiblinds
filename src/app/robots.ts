import type { MetadataRoute } from "next";
import { SITE_INDEXABLE, SITE_URL } from "@/config/site";

/**
 * Crawler policy. Until SITE_INDEXABLE=true everything is blocked.
 * Decision pending with the client: AI-training crawlers (GPTBot, ClaudeBot,
 * Google-Extended). Search and assistant crawlers are allowed after cutover.
 */
export default function robots(): MetadataRoute.Robots {
  if (!SITE_INDEXABLE) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin/", "/api/", "/thank-you/"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
