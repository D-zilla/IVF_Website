import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InfoPage } from "@/components/info/InfoPage";
import { TREATMENT_PAGES } from "@/content/pages";
import { buildMetadata } from "@/lib/seo";

type Params = Promise<{ slug: string }>;

function find(slug: string) {
  return TREATMENT_PAGES.find((p) => p.path === `/treatments/${slug}`);
}

export const dynamicParams = false;

export function generateStaticParams() {
  return TREATMENT_PAGES.map((p) => ({ slug: p.path.split("/").pop()! }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const page = find((await params).slug);
  return page ? buildMetadata(page.meta) : {};
}

export default async function TreatmentPage({ params }: { params: Params }) {
  const page = find((await params).slug);
  if (!page) notFound();
  return <InfoPage page={page} />;
}
