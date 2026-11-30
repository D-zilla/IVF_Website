import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Bump `updated` when a page's content meaningfully changes. A fixed date is
// more honest to crawlers than "now" on every build.
const ROUTES: Array<{ path: string; priority: number; updated: string }> = [
  { path: "/", priority: 1, updated: "2026-11-30" },
  { path: "/contact", priority: 0.9, updated: "2026-11-30" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: new Date(r.updated),
    changeFrequency: "monthly",
    priority: r.priority,
  }));
}
