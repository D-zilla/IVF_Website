import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { expertsSchema, faqPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { CTASection } from "@/components/sections/CTASection";
import { DoctorsGrid } from "@/components/sections/DoctorsGrid";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { HeroImage } from "@/components/sections/HeroImage";
import { ReviewsCarousel } from "@/components/sections/ReviewsCarousel";
import { SpecialtiesGrid } from "@/components/sections/SpecialtiesGrid";
// import { TestimonialVideoGallery } from "@/components/sections/TestimonialVideoGallery"; // section hidden for now
import { TrustSection } from "@/components/sections/TrustSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import homeContent from "@/content/home.json";
import type { HomeContent } from "@/lib/types";

const content = homeContent as HomeContent;

export const metadata: Metadata = buildMetadata(content.meta);

const faqSchema = faqPageSchema(content.faq);
const expertSchema = {
  "@context": "https://schema.org",
  "@graph": expertsSchema(content.doctors.doctors),
};

export default function HomePage() {
  return (
    <>
      <HeroImage content={content.hero} />
      <SpecialtiesGrid content={content.specialties} />
      <TrustSection content={content.trust} />
      <DoctorsGrid content={content.doctors} />
      {/* Hidden for now — "Real IVF Success Stories From Our Happy Couples" */}
      {/* <TestimonialVideoGallery content={content.testimonials} /> */}
      <WhyChooseSection content={content.whyChoose} />
      <ReviewsCarousel content={content.reviews} />
      <FAQAccordion content={content.faq} />
      <CTASection content={content.cta} />
      <JsonLd data={faqSchema} id="ld-faq" />
      <JsonLd data={expertSchema} id="ld-experts" />
    </>
  );
}
