import Image from "next/image";
import type { WhyChooseSectionContent } from "@/lib/types";
import { FeatureIcon } from "@/components/ui/FeatureIcon";

export interface WhyChooseSectionProps {
  content: WhyChooseSectionContent;
}

export function WhyChooseSection({ content }: WhyChooseSectionProps) {
  return (
    <section aria-labelledby="why-choose-heading" className="bg-navy-rich py-20 text-white sm:py-28">
      <div className="mx-auto max-w-site px-6">
        <div className="mb-16 max-w-2xl" data-reveal>
          {content.eyebrow && <span className="eyebrow-dark">{content.eyebrow}</span>}
          <h2
            id="why-choose-heading"
            className="font-serif text-[32px] font-normal leading-[1.12] tracking-[-0.015em] sm:text-[46px]"
          >
            {content.heading}
          </h2>
        </div>
        <ul className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/15">
          {content.features.map((f, i) => (
            <li
              key={f.title}
              data-reveal
              style={{ "--reveal-delay": `${i * 120}ms` } as React.CSSProperties}
              className="lg:px-8 lg:first:pl-0 lg:last:pr-0"
            >
              {f.iconSrc ? (
                <Image src={f.iconSrc} alt="" width={40} height={40} sizes="40px" className="mb-6 h-10 w-10" />
              ) : (
                <FeatureIcon name={f.icon ?? "care"} className="mb-6 h-9 w-9 text-brand-amber" />
              )}
              <h3 className="mb-3 font-serif text-[22px] leading-snug">{f.title}</h3>
              {f.description && (
                <p className="text-[15px] leading-[1.7] text-white/70">{f.description}</p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
