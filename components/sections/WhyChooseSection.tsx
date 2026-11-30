import Image from "next/image";
import type { WhyChooseSectionContent } from "@/lib/types";
import { FeatureIcon } from "@/components/ui/FeatureIcon";

export interface WhyChooseSectionProps {
  content: WhyChooseSectionContent;
}

export function WhyChooseSection({ content }: WhyChooseSectionProps) {
  return (
    <section aria-labelledby="why-choose-heading" className="bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-site px-6">
        <div className="bg-navy-rich grain overflow-hidden rounded-[28px] px-7 py-12 text-white md:px-12 md:py-[64px]">
          <div className="mb-12 text-center" data-reveal>
            {content.eyebrow && <span className="eyebrow-dark">{content.eyebrow}</span>}
            <h2
              id="why-choose-heading"
              className="text-[30px] font-extrabold leading-[1.12] tracking-[-0.02em] sm:text-[40px]"
            >
              {content.heading}
            </h2>
          </div>
          <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {content.features.map((f, i) => (
              <li
                key={f.title}
                data-reveal
                style={{ "--reveal-delay": `${i * 110}ms` } as React.CSSProperties}
                className="group rounded-[18px] p-5 text-center ring-1 ring-inset ring-white/10 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.06] hover:ring-white/25"
              >
                {f.iconSrc ? (
                  <Image
                    src={f.iconSrc}
                    alt=""
                    width={46}
                    height={54}
                    sizes="46px"
                    className="mx-auto mb-4 h-[54px] w-[46px]"
                  />
                ) : (
                  <span className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20 transition duration-500 group-hover:bg-gradient-to-br group-hover:from-brand-amber group-hover:to-brand-orange">
                    <FeatureIcon name={f.icon ?? "care"} className="h-8 w-8 text-brand-amber transition group-hover:text-white" />
                  </span>
                )}
                <h3 className="mb-2 text-[17px] font-bold">{f.title}</h3>
                {f.description && (
                  <p className="text-sm leading-snug text-[#c9d5ff]">{f.description}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
