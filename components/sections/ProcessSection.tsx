import type { ProcessSectionContent } from "@/lib/types";
import { FeatureIcon } from "@/components/ui/FeatureIcon";

const STEP_ICONS = ["consultation", "labs", "genetics", "aftercare"];

export function ProcessSection({ content }: { content: ProcessSectionContent }) {
  return (
    <section aria-labelledby="process-heading" className="py-16 sm:py-20">
      <div className="mx-auto max-w-site px-6">
        <div className="mx-auto mb-14 max-w-3xl text-center" data-reveal>
          {content.eyebrow && <span className="eyebrow">{content.eyebrow}</span>}
          <h2 id="process-heading" className="section-title">
            {content.heading}
          </h2>
          {content.description && (
            <p className="mx-auto mt-4 max-w-[600px] text-[16px] leading-[1.7] text-muted">
              {content.description}
            </p>
          )}
        </div>
        <ol className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Connecting line on large screens */}
          <span
            aria-hidden="true"
            className="absolute left-[12%] right-[12%] top-[38px] hidden h-[2px] bg-[repeating-linear-gradient(90deg,#ff6a13_0_10px,transparent_10px_18px)] opacity-40 lg:block"
          />
          {content.steps.map((step, i) => (
            <li
              key={step.title}
              data-reveal
              style={{ "--reveal-delay": `${i * 120}ms` } as React.CSSProperties}
              className="card-lift group relative flex flex-col p-7"
            >
              <span className="relative mb-6 flex h-[76px] w-[76px] items-center justify-center self-start rounded-[22px] bg-gradient-to-br from-brand-amber via-brand-orange to-brand-coral text-white shadow-glow transition duration-500 group-hover:rotate-6 group-hover:scale-105">
                <FeatureIcon name={STEP_ICONS[i % STEP_ICONS.length]} className="h-8 w-8" />
                <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-brand-navy text-[13px] font-extrabold text-white ring-4 ring-white">
                  {i + 1}
                </span>
              </span>
              {step.tag && (
                <span className="mb-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-brand-orange">
                  {step.tag}
                </span>
              )}
              <h3 className="mb-2 text-[20px] font-bold leading-snug text-brand-navy">{step.title}</h3>
              <p className="text-[14.5px] leading-[1.65] text-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
