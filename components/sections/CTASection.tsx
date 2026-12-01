import type { CTASectionContent } from "@/lib/types";
import { PhoneIcon } from "@/components/ui/icons";

export interface CTASectionProps {
  content: CTASectionContent;
}

export function CTASection({ content }: CTASectionProps) {
  const secondaryExternal = content.secondaryCta?.href.startsWith("http");
  return (
    <section aria-labelledby="cta-heading" className="bg-brand-cream px-4 py-10 sm:px-6 sm:py-16">
      <div
        className="bg-navy-rich mx-auto max-w-site overflow-hidden rounded-[28px] px-7 py-16 text-center text-white md:px-16 md:py-24"
        data-reveal
      >
        <span className="eyebrow-dark">Begin with a conversation</span>
        <h2
          id="cta-heading"
          className="mx-auto mb-6 max-w-[760px] font-serif text-[34px] font-normal leading-[1.1] tracking-[-0.015em] md:text-[54px]"
        >
          {content.heading}
        </h2>
        <p className="mx-auto mb-10 max-w-[600px] text-[17px] leading-[1.75] text-white/70">
          {content.description}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href={content.primaryCta.href} className="btn-primary">
            {content.primaryCta.label}
          </a>
          {content.secondaryCta && (
            <a
              href={content.secondaryCta.href}
              {...(secondaryExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="btn-outline-light"
            >
              <PhoneIcon className="h-[16px] w-[16px] fill-current" aria-hidden="true" />
              {content.secondaryCta.label}
            </a>
          )}
        </div>
        {content.trustItems && content.trustItems.length > 0 && (
          <ul className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 border-t border-white/10 pt-8 text-[14px] text-white/60">
            {content.trustItems.map((item) => (
              <li key={item} className="inline-flex items-center gap-2.5">
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-brand-amber" />
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
