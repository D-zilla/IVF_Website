import type { Metadata } from "next";
import { InfoPage } from "@/components/info/InfoPage";
import { treatments } from "@/content/pages";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(treatments.meta);

export default function TreatmentsPage() {
  return <InfoPage page={treatments} />;
}
