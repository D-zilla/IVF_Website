import Image from "next/image";
import Link from "next/link";
import type { HeroImageContent } from "@/lib/types";
import { CalendarIcon, CheckIcon, WhatsAppIcon } from "@/components/ui/icons";
import { CountUp } from "@/components/motion/CountUp";
import { RotatingWords } from "@/components/motion/RotatingWords";

export interface HeroImageProps {
  content: HeroImageContent;
}

export function HeroImage({ content }: HeroImageProps) {
  const primaryExternal = content.primaryCta.href.startsWith("http");
  const PrimaryTag = primaryExternal ? "a" : Link;
  const secondaryExternal = content.secondaryCta?.href.startsWith("http");
  const badges = content.badges ?? [];
  return (
    <section id="about" aria-labelledby="hero-title" className="pt-6 sm:pt-9">
      <div className="mx-auto w-full max-w-site px-4 sm:px-6">
        <div className="bg-warm relative isolate grid items-center gap-6 overflow-hidden rounded-[28px] px-6 py-10 ring-1 ring-brand-orange/10 sm:px-8 md:grid-cols-[1.05fr_0.95fr] md:py-0 md:pl-[56px] md:pr-0">
          {/* Drifting colour blobs behind the content */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <span className="absolute -right-16 -top-24 h-[380px] w-[380px] animate-blob rounded-full bg-brand-amber/40 blur-3xl" />
            <span className="absolute -bottom-32 left-1/3 h-[340px] w-[340px] animate-blob rounded-full bg-brand-coral/20 blur-3xl [animation-delay:-6s]" />
            <span className="absolute left-[-80px] top-10 h-[220px] w-[220px] animate-blob rounded-full bg-brand-sky/25 blur-3xl [animation-delay:-12s]" />
          </div>

          <div className="max-w-[560px] py-2 md:py-[60px]">
            {content.eyebrow && (
              <span className="eyebrow animate-fade-up bg-white/80">{content.eyebrow}</span>
            )}
            <h1
              id="hero-title"
              className="mb-4 animate-fade-up text-[36px] font-extrabold leading-[1.08] tracking-[-0.03em] text-brand-navy [animation-delay:80ms] md:text-[56px]"
            >
              {content.title}
            </h1>
            {content.rotatingWords && content.rotatingWords.length > 0 && (
              <p className="mb-5 animate-fade-up text-[20px] font-bold leading-tight text-brand-navy [animation-delay:160ms] md:text-[26px]">
                {content.rotatingPrefix}{" "}
                <RotatingWords
                  words={content.rotatingWords}
                  className="text-gradient pb-1"
                />
              </p>
            )}
            <p className="mb-7 max-w-[460px] animate-fade-up text-[15.5px] leading-[1.75] text-muted [animation-delay:220ms]">
              {content.description}
            </p>
            <div className="mb-8 flex animate-fade-up flex-wrap gap-3.5 [animation-delay:300ms]">
              <PrimaryTag href={content.primaryCta.href} className="btn-primary">
                <CalendarIcon className="h-[18px] w-[18px] fill-white" aria-hidden="true" />
                {content.primaryCta.label}
              </PrimaryTag>
              {content.secondaryCta && (
                <a
                  href={content.secondaryCta.href}
                  {...(secondaryExternal
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="btn-light !text-brand-green"
                >
                  <WhatsAppIcon className="h-[18px] w-[18px]" aria-hidden="true" />
                  {content.secondaryCta.label}
                </a>
              )}
            </div>
            <dl className="flex animate-fade-up gap-8 [animation-delay:380ms] sm:gap-12">
              {content.stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="mt-1.5 text-[13px] font-semibold uppercase tracking-wider text-muted">
                    {s.label}
                  </dt>
                  <dd className="text-gradient text-[40px] font-extrabold leading-none md:text-[46px]">
                    <CountUp value={s.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative -mx-6 -mb-10 min-h-[340px] self-stretch sm:-mx-8 md:mx-0 md:mb-0 md:min-h-[560px]">
            <Image
              src={content.image.src}
              alt={content.image.alt}
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-contain object-bottom"
            />
            {badges.map((b, i) => (
              <div
                key={b.title}
                className={`absolute hidden items-center gap-3 rounded-2xl bg-white/90 px-4 py-3 shadow-lift ring-1 ring-black/5 backdrop-blur sm:flex ${
                  i % 2 === 0
                    ? "left-2 top-[22%] animate-float md:left-0"
                    : "bottom-[14%] right-3 animate-float-slow [animation-delay:-3s] md:right-8"
                }`}
              >
                <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-amber to-brand-orange">
                  <span className="absolute inset-0 animate-pulse-ring rounded-full bg-brand-orange/50" />
                  <CheckIcon className="relative h-4 w-4 fill-white" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[14px] font-bold leading-tight text-brand-navy">
                    {b.title}
                  </span>
                  <span className="block text-[12px] text-muted">{b.text}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
