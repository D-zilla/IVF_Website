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
    <section aria-labelledby="trust-heading" className="bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-site px-6">
        <div className="bg-navy-rich grain overflow-hidden rounded-[28px] px-7 py-12 text-white md:px-[56px] md:py-[64px]">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div data-reveal="left">
              {content.eyebrow && <span className="eyebrow-dark">{content.eyebrow}</span>}
              <h2 id="trust-heading" className="mb-[18px] text-[30px] font-extrabold leading-[1.12] tracking-[-0.02em] sm:text-[40px]">
                {content.heading}
              </h2>
              <p className="mb-6 max-w-[430px] text-[15px] leading-[1.7] text-[#c9d5ff]">
                {content.description}
              </p>
              <ul className="mb-7 flex flex-col gap-4">
                {content.points.map((point) => (
                  <li key={point} className="flex items-start gap-3.5 text-base font-medium">
                    <span className="mt-px flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-amber to-brand-orange shadow-glow">
                      <CheckIcon className="h-3.5 w-3.5 fill-white" aria-hidden="true" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3.5">
                <PrimaryTag
                  href={content.primaryCta.href}
                  className="btn-primary"
                >
                  {content.primaryCta.label}
                </PrimaryTag>
                {content.secondaryCta && (
                  <a
                    href={content.secondaryCta.href}
                    {...(secondaryExternal
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="btn-outline-light"
                  >
                    {content.secondaryCta.label}
                  </a>
                )}
              </div>
            </div>
            <ul className="grid grid-cols-2 gap-4 sm:gap-[18px]">
              {content.highlights.map((h, i) => (
                <li
                  key={h.title}
                  data-reveal="zoom"
                  style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
                  className="group flex min-h-[128px] flex-col items-center justify-center gap-3 rounded-[18px] bg-white/[0.07] px-3 py-5 text-center ring-1 ring-inset ring-white/15 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white/[0.13] hover:ring-brand-amber/50"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-amber via-brand-orange to-brand-coral shadow-glow transition duration-500 group-hover:rotate-6 group-hover:scale-110">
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
