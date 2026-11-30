import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { InfoPage } from "@/components/info/InfoPage";
import { DoctorsGrid } from "@/components/sections/DoctorsGrid";
import homeContent from "@/content/home.json";
import { experts } from "@/content/pages";
import { expertsSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import type { HomeContent } from "@/lib/types";

const home = homeContent as HomeContent;

export const metadata: Metadata = buildMetadata(experts.meta);

export default function ExpertsPage() {
  return (
    <InfoPage page={experts}>
      <DoctorsGrid content={{ ...home.doctors, heading: "Meet the team", viewAll: undefined }} />
      <JsonLd data={{ "@context": "https://schema.org", "@graph": expertsSchema(home.doctors.doctors) }} id="ld-experts" />
    </InfoPage>
  );
}
