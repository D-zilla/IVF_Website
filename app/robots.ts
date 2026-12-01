import type { MetadataRoute } from "next";
import { NOINDEX, SITE_URL } from "@/lib/seo";

// Search engines and AI assistants we explicitly welcome. Listing them by name
// documents the intent (GEO) and keeps them allowed even if a stricter "*"
// rule is added later.
const AI_AND_SEARCH_CRAWLERS = [
  "Googlebot",
  "Bingbot",
  "Google-Extended",
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Applebot",
  "Applebot-Extended",
  "DuckAssistBot",
];

export default function robots(): MetadataRoute.Robots {
  // Preview/staging deployments must never be indexed.
  if (NOINDEX) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }

  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_AND_SEARCH_CRAWLERS, allow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
