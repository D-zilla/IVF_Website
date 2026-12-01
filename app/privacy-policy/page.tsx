import type { Metadata } from "next";
import { InfoPage } from "@/components/info/InfoPage";
import { privacyPolicy } from "@/content/pages";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(privacyPolicy.meta);

export default function PrivacyPolicyPage() {
  return <InfoPage page={privacyPolicy} />;
}
