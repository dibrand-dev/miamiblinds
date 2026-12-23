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
  const disallow = ["/admin/", "/api/", "/thank-you/"];
  // Named explicitly so the policy is visible and easy to change per bot.
  // Search and assistant bots: allowed. Training bots: allowed for now (client decision pending).
  const AI_BOTS = [
    "OAI-SearchBot", "ChatGPT-User", "GPTBot", "PerplexityBot", "Perplexity-User",
    "ClaudeBot", "Claude-User", "Claude-SearchBot", "Google-Extended", "Applebot-Extended",
  ];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      ...AI_BOTS.map((userAgent) => ({ userAgent, allow: "/", disallow })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
