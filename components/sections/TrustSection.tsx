import Link from "next/link";
import type { TrustSectionContent } from "@/lib/types";
import { CheckIcon } from "@/components/ui/icons";
import { FeatureIcon } from "@/components/ui/FeatureIcon";

export interface TrustSectionProps {
  content: TrustSectionContent;
}

export function TrustSection({ content }: TrustSectionProps) {
  const primaryExternal = content.primaryCta.href.startsWith("http");
  const PrimaryTag = primaryExternal ? "a" : Link;
  const secondaryExternal = content.secondaryCta?.href.startsWith("http");
  return (
    <section aria-labelledby="trust-heading" className="bg-white py-16">
      <div className="mx-auto max-w-site px-6">
        <div className="rounded-panel bg-gradient-to-br from-[#13245b] to-brand-blue px-7 py-12 text-white md:px-[52px] md:py-[54px]">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <h2 id="trust-heading" className="mb-[18px] text-[28px] font-bold leading-tight tracking-tight sm:text-[34px]">
                {content.heading}
              </h2>
              <p className="mb-6 max-w-[430px] text-[15px] leading-[1.7] text-[#d7ddf0]">
                {content.description}
              </p>
              <ul className="mb-7 flex flex-col gap-4">
                {content.points.map((point) => (
                  <li key={point} className="flex items-start gap-3.5 text-base font-medium">
                    <span className="mt-px flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-orange">
                      <CheckIcon className="h-3.5 w-3.5 fill-white" aria-hidden="true" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3.5">
                <PrimaryTag
                  href={content.primaryCta.href}
                  className="inline-flex items-center rounded-card bg-brand-orange px-[26px] py-[13px] text-base font-bold text-white shadow-[0_6px_16px_rgba(239,118,35,0.35)] transition hover:-translate-y-0.5 hover:bg-brand-orangeDark"
                >
                  {content.primaryCta.label}
                </PrimaryTag>
                {content.secondaryCta && (
                  <a
                    href={content.secondaryCta.href}
                    {...(secondaryExternal
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="inline-flex items-center rounded-card bg-white px-[26px] py-[13px] text-base font-bold text-brand-green transition hover:-translate-y-0.5"
                  >
                    {content.secondaryCta.label}
                  </a>
                )}
              </div>
            </div>
            <ul className="grid grid-cols-2 gap-[18px]">
              {content.highlights.map((h) => (
                <li
                  key={h.title}
                  className="flex min-h-[120px] flex-col items-center justify-center gap-3 rounded-card bg-white/[0.07] px-3 py-5 text-center ring-1 ring-inset ring-white/15 backdrop-blur-sm transition hover:-translate-y-1 hover:bg-white/[0.12]"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-orange shadow-[0_6px_16px_rgba(239,118,35,0.35)]">
                    <FeatureIcon name={h.icon ?? "care"} className="h-7 w-7 shrink-0 text-white" />
                  </span>
                  <span className="text-center text-[15px] font-semibold leading-tight">
                    {h.title}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
