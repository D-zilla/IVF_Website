import type { MetadataRoute } from "next";
import { INFO_PAGES } from "@/content/pages";
import { SITE_URL } from "@/lib/seo";

// Bump `updated` (here or in content/pages/*) when a page's content
// meaningfully changes. A fixed date is more honest to crawlers than "now".
const CORE_ROUTES: Array<{ path: string; priority: number; updated: string }> = [
  { path: "/", priority: 1, updated: "2026-11-30" },
  { path: "/contact", priority: 0.9, updated: "2026-11-30" },
];

function priorityFor(path: string): number {
  if (path === "/treatments" || path === "/treatments/ivf") return 0.9;
  if (path.startsWith("/treatments/") || path === "/international-patients") return 0.8;
  if (path === "/privacy-policy") return 0.2;
  return 0.6;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    ...CORE_ROUTES,
    ...INFO_PAGES.map((p) => ({ path: p.path, priority: priorityFor(p.path), updated: p.updated })),
  ];
  return routes.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: new Date(r.updated),
    changeFrequency: "monthly",
    priority: r.priority,
  }));
}
