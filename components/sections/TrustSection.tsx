import Link from "next/link";
import type { TrustSectionContent } from "@/lib/types";
import { CheckIcon } from "@/components/ui/icons";

export interface TrustSectionProps {
  content: TrustSectionContent;
}

export function TrustSection({ content }: TrustSectionProps) {
  const primaryExternal = content.primaryCta.href.startsWith("http");
  const PrimaryTag = primaryExternal ? "a" : Link;
  return (
    <section aria-labelledby="trust-heading" className="bg-brand-sand py-20 sm:py-28">
      <div className="mx-auto grid max-w-site gap-14 px-6 md:grid-cols-2 md:gap-20">
        <div data-reveal>
          {content.eyebrow && <span className="eyebrow">{content.eyebrow}</span>}
          <h2 id="trust-heading" className="section-title mb-7">
            {content.heading}
          </h2>
          <p className="mb-10 max-w-[480px] text-[17px] leading-[1.8] text-muted">
            {content.description}
          </p>
          <PrimaryTag href={content.primaryCta.href} className="btn-primary">
            {content.primaryCta.label}
          </PrimaryTag>
        </div>
        <ul className="self-center" data-reveal style={{ "--reveal-delay": "150ms" } as React.CSSProperties}>
          {content.points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-5 border-b border-brand-navy/10 py-6 first:border-t"
            >
              <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-brand-orange/50">
                <CheckIcon className="h-3 w-3 fill-brand-orange" aria-hidden="true" />
              </span>
              <span className="font-serif text-[21px] leading-snug text-brand-navy">{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
