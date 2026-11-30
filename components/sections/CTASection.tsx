import type { CTASectionContent } from "@/lib/types";
import { MotherChildIcon } from "@/components/ui/MotherChildIcon";
import {
  CalendarIcon,
  PhoneIcon,
  ShieldIcon,
  UsersIcon,
  ClockIcon,
} from "@/components/ui/icons";

export interface CTASectionProps {
  content: CTASectionContent;
}

const trustIcons = [ShieldIcon, UsersIcon, ClockIcon];

export function CTASection({ content }: CTASectionProps) {
  const secondaryExternal = content.secondaryCta?.href.startsWith("http");
  return (
    <section aria-labelledby="cta-heading" className="bg-white py-10 sm:py-16">
      <div className="mx-auto max-w-site px-6">
        <div className="bg-navy-rich grain relative overflow-hidden rounded-[28px] px-7 py-14 text-center text-white md:px-10 md:py-[72px]" data-reveal="zoom">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-[1]">
            <span className="absolute -left-20 -top-20 h-72 w-72 animate-blob rounded-full bg-brand-orange/30 blur-3xl" />
            <span className="absolute -bottom-24 -right-16 h-80 w-80 animate-blob rounded-full bg-brand-blue/50 blur-3xl [animation-delay:-8s]" />
          </div>
          <div className="relative mx-auto mb-6 flex h-[64px] w-[64px] items-center justify-center rounded-full bg-gradient-to-br from-brand-amber to-brand-orange shadow-glow-lg">
            <span aria-hidden="true" className="absolute inset-0 animate-pulse-ring rounded-full bg-brand-orange/50" />
            <MotherChildIcon className="relative h-9 w-9 text-white" aria-hidden="true" />
          </div>
          <h2
            id="cta-heading"
            className="mb-4 text-[30px] font-extrabold leading-[1.1] tracking-[-0.02em] md:text-[46px]"
          >
            {content.heading}
          </h2>
          <p className="mx-auto mb-8 max-w-[660px] text-base leading-relaxed text-[#c9d5ff]">
            {content.description}
          </p>
          <div className="mb-9 flex flex-wrap justify-center gap-[18px]">
            <a
              href={content.primaryCta.href}
              className="btn-primary"
            >
              <CalendarIcon className="h-[18px] w-[18px] fill-white" aria-hidden="true" />
              {content.primaryCta.label}
            </a>
            {content.secondaryCta && (
              <a
                href={content.secondaryCta.href}
                {...(secondaryExternal
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="btn-outline-light group"
              >
                <PhoneIcon className="h-[18px] w-[18px] fill-current" aria-hidden="true" />
                {content.secondaryCta.label}
              </a>
            )}
          </div>
          {content.trustItems && content.trustItems.length > 0 && (
            <ul className="flex flex-wrap justify-center gap-x-10 gap-y-4 text-[15px] text-[#c9d5ff]">
              {content.trustItems.map((item, i) => {
                const Icon = trustIcons[i % trustIcons.length];
                return (
                  <li key={item} className="inline-flex items-center gap-2.5">
                    <Icon className="h-[18px] w-[18px] fill-brand-amber" aria-hidden="true" />
                    {item}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
