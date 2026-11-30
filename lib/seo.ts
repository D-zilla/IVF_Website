import type { Metadata } from "next";
import type { PageMeta } from "./types";

// Canonical production domain — used for canonical URLs, Open Graph, sitemap,
// llms.txt and JSON-LD. Preview deployments (e.g. a staging subdomain) keep
// pointing canonicals here so search engines never treat the preview as the
// real site.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.alchemyivf.com").replace(/\/$/, "");
export const SITE_NAME = "Alchemy IVF";

// Set NEXT_PUBLIC_NOINDEX=true on preview/staging deployments. It turns
// robots.txt into "Disallow: /" and adds a noindex robots meta tag to every
// page. Leave it unset on production.
export const NOINDEX = process.env.NEXT_PUBLIC_NOINDEX === "true";

export const DEFAULT_OG_IMAGE = {
  url: "/images/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Alchemy IVF — trusted IVF & fertility consultancy in Kathmandu, Nepal",
};

export const LOGO_URL = `${SITE_URL}/images/logo.png`;

export function absoluteUrl(path: string): string {
  return path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

export function buildMetadata(meta: PageMeta): Metadata {
  const og = meta.ogImage
    ? { url: meta.ogImage.src, width: meta.ogImage.width, height: meta.ogImage.height, alt: meta.ogImage.alt }
    : DEFAULT_OG_IMAGE;
  return {
    title: { absolute: meta.title },
    description: meta.description,
    alternates: meta.canonical ? { canonical: meta.canonical } : undefined,
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: meta.title,
      description: meta.description,
      url: meta.canonical ?? "/",
      images: [og],
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [og.url],
    },
  };
}
