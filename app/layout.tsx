import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { CalendlyPopup } from "@/components/CalendlyPopup";
import { JsonLd } from "@/components/JsonLd";
import { REVEAL_BOOT_SCRIPT, RevealObserver } from "@/components/motion/RevealObserver";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { TopBar } from "@/components/layout/TopBar";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import site from "@/content/site.json";
import { siteGraphSchema } from "@/lib/schema";
import { DEFAULT_OG_IMAGE, NOINDEX, SITE_NAME, SITE_URL } from "@/lib/seo";
import type { SiteContent } from "@/lib/types";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

// Editorial serif for headings.
const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const content = site as SiteContent;
const siteSchema = siteGraphSchema(content);

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Trusted IVF & Fertility Consultancy in Kathmandu, Nepal`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Alchemy IVF is a trusted fertility service provider in Kathmandu, Nepal, offering expert fertility consultation, reproductive wellness guidance, gyno support and treatment facilitation for couples on their journey to parenthood.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Trusted IVF & Fertility Consultancy in Kathmandu, Nepal`,
    description:
      "Trusted fertility consultancy in Kathmandu guiding couples through IVF, IUI, ICSI, donor programs and fertility preservation with expert, personalised advice.",
    url: "/",
    images: [DEFAULT_OG_IMAGE],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Trusted IVF & Fertility Consultancy in Kathmandu, Nepal`,
    description:
      "Trusted fertility consultancy in Kathmandu guiding couples through IVF, IUI, ICSI, donor programs and fertility preservation.",
    images: [DEFAULT_OG_IMAGE.url],
  },
  applicationName: SITE_NAME,
  robots: NOINDEX
    ? { index: false, follow: false, googleBot: { index: false, follow: false } }
    : {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
      },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
          other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
            ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
            : undefined,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: REVEAL_BOOT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-brand-cream font-sans text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <TopBar content={content.topBar} />
        <Header content={content.header} />
        <main id="main">{children}</main>
        <Footer content={content.footer} />
        <WhatsAppFloat content={content.whatsapp} />
        <CalendlyPopup />
        <JsonLd data={siteSchema} id="ld-site" />
        <RevealObserver />
        <Analytics />
      </body>
    </html>
  );
}
