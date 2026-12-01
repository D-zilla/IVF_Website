import type { Metadata } from "next";
import { InfoPage } from "@/components/info/InfoPage";
import { internationalPatients } from "@/content/pages";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(internationalPatients.meta);

export default function InternationalPatientsPage() {
  return <InfoPage page={internationalPatients} />;
}
