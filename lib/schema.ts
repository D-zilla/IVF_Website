// JSON-LD builders. Each returns a plain object that <JsonLd> serialises.
//
// The sitewide graph links three entities by @id so search engines and AI
// assistants read them as one business:
//   WebSite  --publisher-->  MedicalBusiness  <--worksFor--  Person (experts)

import type { DoctorCardContent, FAQSectionContent, InfoPageContent, SiteContent } from "./types";
import { DEFAULT_OG_IMAGE, LOGO_URL, SITE_NAME, SITE_URL, absoluteUrl } from "./seo";

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Drops keys whose value is empty ("", [], null, undefined) so placeholders never leak into the schema. */
function compact<T extends Record<string, unknown>>(obj: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => {
      if (v === undefined || v === null || v === "") return false;
      if (Array.isArray(v) && v.length === 0) return false;
      return true;
    }),
  ) as Partial<T>;
}

// Alchemy IVF is an advisory/consultancy business that facilitates treatment,
// so it is typed as both MedicalBusiness (health-related) and
// ProfessionalService (advisory) rather than as a MedicalClinic.
export function organizationSchema(site: SiteContent) {
  const b = site.business;
  const phones = site.footer.contact.phones;
  return compact({
    "@type": ["MedicalBusiness", "ProfessionalService"],
    "@id": ORG_ID,
    name: SITE_NAME,
    legalName: b.legalName,
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: LOGO_URL },
    image: absoluteUrl(DEFAULT_OG_IMAGE.url),
    description: b.summary,
    email: b.email,
    telephone: site.topBar.phone.tel,
    priceRange: b.priceRange,
    hasMap: b.mapUrl,
    address: compact({
      "@type": "PostalAddress",
      streetAddress: b.streetAddress,
      addressLocality: b.locality,
      addressRegion: b.region,
      postalCode: b.postalCode,
      addressCountry: b.countryCode,
    }),
    geo: b.geo ? { "@type": "GeoCoordinates", latitude: b.geo.latitude, longitude: b.geo.longitude } : undefined,
    openingHours: b.openingHours,
    areaServed: b.areaServed?.map((name) => ({ "@type": "Country", name })),
    knowsAbout: b.services,
    sameAs: b.sameAs,
    contactPoint: phones.map((p) => ({
      "@type": "ContactPoint",
      telephone: p.href?.replace("tel:", "") ?? p.value,
      contactType: "customer service",
      areaServed: p.label,
    })),
    makesOffer: b.services.map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  });
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
  };
}

/** Experts listed on the site, each linked to the business. */
export function expertsSchema(doctors: DoctorCardContent[]) {
  return doctors.map((d, i) =>
    compact({
      "@type": "Person",
      "@id": `${SITE_URL}/#expert-${i + 1}`,
      name: d.name,
      jobTitle: d.title,
      image: absoluteUrl(d.image.src),
      url: d.href ? absoluteUrl(d.href) : undefined,
      worksFor: { "@id": ORG_ID },
    }),
  );
}

/** The sitewide graph rendered once in the root layout. */
export function siteGraphSchema(site: SiteContent) {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationSchema(site), websiteSchema()],
  };
}

export function faqPageSchema(faq: FAQSectionContent) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: stripLinks(item.answer),
      },
    })),
  };
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function breadcrumbListSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.url),
    })),
  };
}

/** Strips [label](/path) link syntax so JSON-LD carries plain text. */
function stripLinks(text: string): string {
  return text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, "$1");
}

/** MedicalWebPage for long-form info pages, linked to the business and website. */
export function medicalWebPageSchema(page: InfoPageContent) {
  const url = absoluteUrl(page.path);
  return {
    "@context": "https://schema.org",
    "@type": page.medical ? "MedicalWebPage" : "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: page.meta.title,
    headline: page.title,
    description: page.meta.description,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
    dateModified: page.updated,
    ...(page.medical ? { audience: { "@type": "PatientsAudience" } } : {}),
    ...(page.about
      ? {
          about: compact({
            "@type": page.about.type,
            name: page.about.name,
            alternateName: page.about.alternateName,
            description: page.about.description ? stripLinks(page.about.description) : undefined,
          }),
        }
      : {}),
    abstract: stripLinks(page.intro),
  };
}
