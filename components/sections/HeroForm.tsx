import type { HeroFormContent, HeroFormFeature } from "@/lib/types";
import { ConsultationForm } from "./ConsultationForm";
import {
  HeartPulseIcon,
  StarIcon,
  MessageIcon,
  CalendarIcon,
  UsersDuoIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";

export interface HeroFormProps {
  content: HeroFormContent;
}

export function HeroForm({ content }: HeroFormProps) {
  return (
    <section aria-labelledby="hero-form-title" className="bg-warm relative isolate overflow-hidden py-12 md:py-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <span className="absolute -right-20 -top-24 h-[380px] w-[380px] animate-blob rounded-full bg-brand-amber/35 blur-3xl" />
        <span className="absolute -bottom-32 left-[-60px] h-[320px] w-[320px] animate-blob rounded-full bg-brand-sky/20 blur-3xl [animation-delay:-9s]" />
      </div>
      <div className="mx-auto max-w-site px-6">
        <div className="grid items-start gap-9 md:grid-cols-2">
          <LandingCard content={content} />
          {/* On phones the form comes first so visitors can act without scrolling. */}
          <div className="order-first flex flex-col gap-[18px] md:order-none">
            <ConsultationForm content={content.form} />
            <a
              href={content.whatsappCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2.5 rounded-pill bg-gradient-to-r from-[#2bd46a] to-brand-green px-[30px] py-[15px] text-base font-bold text-white shadow-[0_10px_24px_-8px_rgba(34,180,85,0.6)] transition hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="h-[18px] w-[18px] fill-white" aria-hidden="true" />
              {content.whatsappCta.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function LandingCard({ content }: { content: HeroFormContent }) {
  const rating = Math.round(parseFloat(content.trust.rating)) || 5;
  return (
    <div className="animate-fade-up rounded-[24px] bg-white/90 p-8 shadow-lift ring-1 ring-black/[0.04] backdrop-blur">
      <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-brand-orangeBg px-3.5 py-[7px] text-sm font-semibold text-brand-orange">
        <HeartPulseIcon className="h-4 w-4 fill-brand-orange" aria-hidden="true" />
        {content.trust.badgeLabel}
      </span>

      <div className="mb-[18px] flex items-center gap-2.5">
        <div
          className="flex gap-[3px]"
          role="img"
          aria-label={`Rating: ${content.trust.rating} out of ${content.trust.ratingMax ?? "5"}`}
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <StarIcon
              key={i}
              className={`h-5 w-5 ${i < rating ? "fill-[#FFB400]" : "fill-[#E0E0E0]"}`}
            />
          ))}
        </div>
        <span className="text-gradient text-[26px] font-extrabold">{content.trust.rating}</span>
        <span className="flex items-center gap-1.5 text-[15px] text-muted">
          <MessageIcon className="h-[18px] w-[18px] fill-muted" aria-hidden="true" />
          {content.trust.reviewsLabel}
        </span>
      </div>

      <p className="mb-3.5 text-[15px] font-bold">{content.trust.trustLine}</p>

      <h1
        id="hero-form-title"
        className="mb-[18px] text-[28px] font-extrabold leading-[1.15] tracking-tight text-brand-navy md:text-[34px]"
      >
        {content.titleHighlight}
      </h1>

      <div className="mb-[18px] flex gap-3.5">
        <div className="w-1 shrink-0 rounded-[3px] bg-gradient-to-b from-brand-amber to-brand-orange" />
        <h2 className="text-[19px] font-bold leading-snug text-brand-orange md:text-[21px]">{content.title}</h2>
      </div>

      <p className="mb-[26px] text-[15px] leading-[1.7] text-muted">{content.description}</p>

      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {content.features.map((feature) => (
          <FeatureTile key={feature.title} feature={feature} />
        ))}
      </ul>
    </div>
  );
}

function FeatureTile({ feature }: { feature: HeroFormFeature }) {
  return (
    <li className="group flex items-center gap-3 rounded-2xl bg-brand-orangeBg p-4 ring-1 ring-inset ring-brand-orange/15 transition duration-300 hover:-translate-y-1 hover:shadow-glow sm:flex-col sm:items-start">
      <div className="h-6 w-6 shrink-0 text-brand-orange">
        <FeatureIcon name={feature.icon} />
      </div>
      <div>
        <div className="text-[16px] font-extrabold leading-tight text-brand-navy">{feature.title}</div>
        <div className="mt-0.5 text-[13px] font-medium text-muted">{feature.subtitle}</div>
      </div>
    </li>
  );
}

function FeatureIcon({ name }: { name?: HeroFormFeature["icon"] }) {
  switch (name) {
    case "users":
      return <UsersDuoIcon className="h-full w-full fill-brand-orange" aria-hidden="true" />;
    case "heart":
      return <HeartPulseIcon className="h-full w-full fill-brand-orange" aria-hidden="true" />;
    case "calendar":
    default:
      return <CalendarIcon className="h-full w-full fill-brand-orange" aria-hidden="true" />;
  }
}
