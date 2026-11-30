// Typed content module.
// All JSON files in /content must satisfy interfaces declared here.

export interface NavLink {
  label: string;
  href: string;
}

export interface PhoneNumber {
  label: string;
  display: string;
  tel: string;
}

export interface TopBarContent {
  location: string;
  phone: PhoneNumber;
}

export interface BrandContent {
  name: string;
  tagline: string;
  logoAlt: string;
}

export interface HeaderContent {
  brand: BrandContent;
  nav: NavLink[];
  ctaLabel: string;
  ctaHref: string;
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}

export interface FooterContactItem {
  label: string;
  value: string;
  href?: string;
}

export interface FooterContent {
  brand: BrandContent;
  description: string;
  quickLinks: FooterColumn;
  services: FooterColumn;
  contact: {
    title: string;
    address: FooterContactItem;
    phones: FooterContactItem[];
  };
  copyright: string;
}

export interface WhatsAppContent {
  number: string;
  label: string;
  defaultMessage?: string;
}

/**
 * Business facts used only for structured data (JSON-LD) and llms.txt.
 * Every field is optional: empty values are left out of the output, so fill
 * them in as the client confirms each fact.
 */
export interface BusinessContent {
  legalName?: string;
  /** One-paragraph factual summary used by schema and llms.txt. */
  summary: string;
  streetAddress?: string;
  locality: string;
  region?: string;
  postalCode?: string;
  /** ISO 3166-1 alpha-2 country code, e.g. "NP". */
  countryCode: string;
  email?: string;
  geo?: { latitude: number; longitude: number } | null;
  /** schema.org openingHours strings, e.g. "Mo-Fr 09:00-18:00". */
  openingHours?: string[];
  /** Google Maps link for the business. */
  mapUrl?: string;
  /** Official profiles: Google Business Profile, Facebook, Instagram, YouTube, etc. */
  sameAs?: string[];
  priceRange?: string;
  areaServed?: string[];
  services: string[];
}

export interface SiteContent {
  business: BusinessContent;
  topBar: TopBarContent;
  header: HeaderContent;
  footer: FooterContent;
  whatsapp: WhatsAppContent;
}

// ---------- shared atoms ----------

export interface ImageAsset {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface CTAAction {
  label: string;
  href: string;
}

export interface Stat {
  value: string;
  label: string;
}

// ---------- home hero ----------

export interface HeroBadge {
  title: string;
  text: string;
}

export interface HeroImageContent {
  eyebrow?: string;
  title: string;
  /** Short line under the H1 that cycles through these words. */
  rotatingPrefix?: string;
  rotatingWords?: string[];
  /** Small floating cards over the hero photo. */
  badges?: HeroBadge[];
  description: string;
  stats: Stat[];
  primaryCta: CTAAction;
  secondaryCta?: CTAAction;
  image: ImageAsset;
}

// ---------- contact hero ----------

export interface HeroFormTrust {
  badgeLabel: string;
  avatars: ImageAsset[];
  rating: string;
  ratingMax?: string;
  reviewsLabel: string;
  trustLine: string;
}

export interface HeroFormFeature {
  icon?: "calendar" | "users" | "heart" | "shield" | "check";
  title: string;
  subtitle: string;
}

export interface HeroFormContent {
  trust: HeroFormTrust;
  titleHighlight: string;
  title: string;
  description: string;
  features: HeroFormFeature[];
  form: ConsultationFormContent;
  whatsappCta: CTAAction;
}

// ---------- specialty card grid ----------

export interface SpecialtyCardContent {
  title: string;
  description?: string;
  ctaLabel: string;
  href: string;
  /** Registry name resolved by <FeatureIcon> (e.g. "ivf", "iui"). */
  icon?: string;
  iconSrc?: string;
}

export interface SpecialtiesSectionContent {
  eyebrow?: string;
  heading: string;
  items: SpecialtyCardContent[];
  viewAll?: CTAAction;
}

// ---------- trust section (dark navy) ----------

export interface TrustHighlight {
  title: string;
  /** Registry name resolved by <FeatureIcon> (e.g. "care", "ovum"). */
  icon?: string;
  iconSrc?: string;
}

export interface TrustSectionContent {
  eyebrow?: string;
  heading: string;
  description: string;
  points: string[];
  highlights: TrustHighlight[];
  primaryCta: CTAAction;
  secondaryCta?: CTAAction;
}

// ---------- doctors ----------

export interface DoctorCardContent {
  name: string;
  title: string;
  image: ImageAsset;
  href?: string;
}

export interface DoctorsSectionContent {
  eyebrow?: string;
  heading: string;
  doctors: DoctorCardContent[];
  viewAll?: CTAAction;
}

// ---------- testimonial video gallery ----------

export interface TestimonialVideo {
  poster: ImageAsset;
  videoUrl?: string;
  caption?: string;
}

export interface TestimonialGalleryContent {
  heading: string;
  videos: TestimonialVideo[];
  viewAll?: CTAAction;
}

// ---------- why choose section ----------

export interface WhyChooseFeature {
  title: string;
  description?: string;
  /** Registry name resolved by <FeatureIcon> (e.g. "doctors", "labs"). */
  icon?: string;
  iconSrc?: string;
}

export interface WhyChooseSectionContent {
  eyebrow?: string;
  heading: string;
  features: WhyChooseFeature[];
}

// ---------- reviews ----------

export interface ReviewContent {
  author: string;
  timeAgo?: string;
  rating: number;
  body: string;
  sourceIconSrc?: string;
  sourceLabel?: string;
  avatarLetter?: string;
}

export interface ReviewsSectionContent {
  eyebrow?: string;
  heading: string;
  reviews: ReviewContent[];
}

// ---------- FAQ ----------

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQSectionContent {
  eyebrow?: string;
  heading: string;
  items: FAQItem[];
}

// ---------- CTA section ----------

export interface CTASectionContent {
  eyebrow?: string;
  iconLabel?: string;
  heading: string;
  description: string;
  primaryCta: CTAAction;
  secondaryCta?: CTAAction;
  trustItems?: string[];
}

// ---------- consultation form ----------

export type FormFieldType = "text" | "tel" | "email" | "number";

export interface ConsultationFormField {
  name: string;
  label: string;
  placeholder?: string;
  required?: boolean;
  type: FormFieldType;
  inputMode?: "text" | "tel" | "email" | "numeric";
  pattern?: string;
  maxLength?: number;
  /** Google Forms entry id (e.g. "entry.257426540") this field maps to. */
  entryId?: string;
}

export interface ConsultationFormContent {
  title: string;
  fields: ConsultationFormField[];
  submitLabel: string;
  sendingLabel?: string;
  successMessage?: string;
  errorMessage?: string;
  reassurance: string;
  disclaimer: string;
  action?: string;
}

// ---------- compliance notice ----------

export interface ComplianceNoticeContent {
  heading: string;
  bullets: string[];
  image?: ImageAsset;
}

// ---------- page-level shapes ----------

export interface PageMeta {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: ImageAsset;
}

export interface ProcessStep {
  title: string;
  description: string;
  tag?: string;
}

export interface ProcessSectionContent {
  eyebrow?: string;
  heading: string;
  description?: string;
  steps: ProcessStep[];
}

export interface HomeContent {
  meta: PageMeta;
  hero: HeroImageContent;
  process?: ProcessSectionContent;
  specialties: SpecialtiesSectionContent;
  trust: TrustSectionContent;
  doctors: DoctorsSectionContent;
  testimonials: TestimonialGalleryContent;
  whyChoose: WhyChooseSectionContent;
  reviews: ReviewsSectionContent;
  faq: FAQSectionContent;
  cta: CTASectionContent;
}

export interface ContactContent {
  meta: PageMeta;
  hero: HeroFormContent;
  compliance: ComplianceNoticeContent;
}

export interface StubPageContent {
  title: string;
  description: string;
  heading: string;
  body: string;
}

export interface StubsContent {
  about: StubPageContent;
  treatments: StubPageContent;
  doctors: StubPageContent;
  blog: StubPageContent;
}

// ---------- long-form info pages (treatments, cost, about, …) ----------

export interface InfoStep {
  title: string;
  text: string;
}

export interface InfoTable {
  caption?: string;
  columns: string[];
  rows: string[][];
}

/**
 * One H2 section. Text fields support inline links written as
 * [label](/path) — rendered as internal links.
 */
export interface InfoSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: InfoStep[];
  table?: InfoTable;
  /** Optional short paragraph shown after the list/table. */
  after?: string;
}

export interface InfoFact {
  label: string;
  value: string;
}

export interface InfoSource {
  label: string;
  url: string;
}

/** What the page is about, for MedicalWebPage JSON-LD. */
export interface InfoAbout {
  type: "MedicalProcedure" | "MedicalTest" | "MedicalTherapy" | "MedicalCondition" | "Thing";
  name: string;
  alternateName?: string[];
  description?: string;
}

export interface InfoPageContent {
  /** Route, e.g. "/treatments/ivf". */
  path: string;
  /** Short name for breadcrumbs, cards and navigation. */
  navLabel: string;
  /** One-line teaser used on cards that link to this page. */
  cardSummary: string;
  meta: PageMeta;
  eyebrow: string;
  /** The page's H1. */
  title: string;
  /** Answer-first opening paragraph (what search snippets and AI tools quote). */
  intro: string;
  facts?: InfoFact[];
  sections: InfoSection[];
  faq?: FAQSectionContent;
  related?: string[];
  sources?: InfoSource[];
  about?: InfoAbout;
  /** ISO date the content last changed. */
  updated: string;
  /** Adds the "general information, not medical advice" note. */
  medical?: boolean;
  /** Parent crumb between Home and this page, e.g. Treatments. */
  parent?: { name: string; href: string };
}
