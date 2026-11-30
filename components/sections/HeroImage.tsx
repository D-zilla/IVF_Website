import Image from "next/image";
import Link from "next/link";
import type { HeroImageContent } from "@/lib/types";
import { WhatsAppIcon } from "@/components/ui/icons";

export interface HeroImageProps {
  content: HeroImageContent;
}

/** Splits off the last word so it can be set in the italic accent. */
function splitTitle(title: string): [string, string] {
  const i = title.lastIndexOf(" ");
  return i === -1 ? ["", title] : [title.slice(0, i + 1), title.slice(i + 1)];
}

export function HeroImage({ content }: HeroImageProps) {
  const primaryExternal = content.primaryCta.href.startsWith("http");
  const PrimaryTag = primaryExternal ? "a" : Link;
  const secondaryExternal = content.secondaryCta?.href.startsWith("http");
  const [lead, last] = splitTitle(content.title);
  return (
    <section id="about" aria-labelledby="hero-title" className="overflow-hidden">
      <div className="mx-auto grid w-full max-w-site items-center gap-12 px-6 pb-16 pt-12 md:grid-cols-[1.1fr_0.9fr] md:gap-16 md:pb-24 md:pt-20">
        <div className="animate-fade-up">
          {content.eyebrow && <span className="eyebrow">{content.eyebrow}</span>}
          <h1
            id="hero-title"
            className="display-title mb-7 text-[44px] leading-[1.04] sm:text-[60px] lg:text-[72px]"
          >
            {lead}
            <span className="accent">{last}</span>
          </h1>
          <p className="mb-10 max-w-[480px] text-[17px] leading-[1.75] text-muted">
            {content.description}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <PrimaryTag href={content.primaryCta.href} className="btn-primary">
              {content.primaryCta.label}
            </PrimaryTag>
            {content.secondaryCta && (
              <a
                href={content.secondaryCta.href}
                {...(secondaryExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="btn-light"
              >
                <WhatsAppIcon className="h-[18px] w-[18px]" aria-hidden="true" />
                {content.secondaryCta.label}
              </a>
            )}
          </div>
        </div>

        {/* Arch-framed photo */}
        <div className="relative isolate mx-auto w-full max-w-[460px] animate-fade-up [animation-delay:200ms]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[28px] bg-brand-sand">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-brand-orangeLight/70 to-transparent"
            />
            <Image
              src={content.image.src}
              alt={content.image.alt}
              fill
              priority
              sizes="(min-width: 768px) 460px, 100vw"
              className="slow-zoom object-contain object-bottom"
            />
          </div>
          <span
            aria-hidden="true"
            className="absolute -left-5 top-10 -z-10 h-[85%] w-full rounded-t-[999px] rounded-b-[28px] border border-brand-orange/30"
          />
        </div>
      </div>
    </section>
  );
}
