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
    <section aria-labelledby="hero-form-title" className="bg-brand-cream py-12 md:py-20">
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
              className="flex w-full items-center justify-center gap-2.5 rounded-pill bg-brand-green px-[30px] py-[15px] text-base font-semibold text-white transition hover:brightness-95"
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
    <div className="animate-fade-up rounded-[24px] border border-brand-line bg-white p-8 md:p-10">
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
        className="display-title mb-[18px] text-[32px] leading-[1.1] md:text-[42px]"
      >
        {content.titleHighlight}
      </h1>

      <div className="mb-[18px] flex gap-3.5">
        <div className="w-px shrink-0 bg-brand-orange" />
        <h2 className="font-serif text-[20px] italic leading-snug text-brand-orange md:text-[22px]">{content.title}</h2>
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
    <li className="flex items-center gap-3 rounded-2xl border border-brand-line bg-brand-cream p-4 sm:flex-col sm:items-start">
      <div className="h-6 w-6 shrink-0 text-brand-orange">
        <FeatureIcon name={feature.icon} />
      </div>
      <div>
        <div className="font-serif text-[18px] leading-tight text-brand-navy">{feature.title}</div>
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
