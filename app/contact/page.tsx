import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ComplianceNotice } from "@/components/sections/ComplianceNotice";
import { HeroForm } from "@/components/sections/HeroForm";
import contactContent from "@/content/contact.json";
import { breadcrumbListSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import type { ContactContent } from "@/lib/types";

const content = contactContent as ContactContent;

export const metadata: Metadata = buildMetadata(content.meta);

const breadcrumbSchema = breadcrumbListSchema([
  { name: "Home", url: "/" },
  { name: "Contact", url: "/contact" },
]);

export default function ContactPage() {
  return (
    <>
      <HeroForm content={content.hero} />
      <ComplianceNotice content={content.compliance} />
      <JsonLd data={breadcrumbSchema} id="ld-breadcrumb" />
    </>
  );
}
