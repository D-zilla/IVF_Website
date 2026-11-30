import type { Metadata } from "next";
import { InfoPage } from "@/components/info/InfoPage";
import { about } from "@/content/pages";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(about.meta);

export default function AboutPage() {
  return <InfoPage page={about} />;
}
