import type { ProcessSectionContent } from "@/lib/types";

export function ProcessSection({ content }: { content: ProcessSectionContent }) {
  return (
    <section aria-labelledby="process-heading" className="py-20 sm:py-28">
      <div className="mx-auto max-w-site px-6">
        <div className="mb-16 grid gap-6 md:grid-cols-2 md:items-end" data-reveal>
          <div>
            {content.eyebrow && <span className="eyebrow">{content.eyebrow}</span>}
            <h2 id="process-heading" className="section-title">
              {content.heading}
            </h2>
          </div>
          {content.description && (
            <p className="max-w-[460px] text-[17px] leading-[1.75] text-muted md:justify-self-end">
              {content.description}
            </p>
          )}
        </div>
        <ol className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {content.steps.map((step, i) => (
            <li
              key={step.title}
              data-reveal
              style={{ "--reveal-delay": `${i * 140}ms` } as React.CSSProperties}
              className="border-t border-brand-navy/15 pt-6"
            >
              <span className="mb-6 block font-serif text-[56px] italic leading-none text-brand-orange">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mb-3 font-serif text-[23px] leading-snug text-brand-navy">{step.title}</h3>
              <p className="text-[15px] leading-[1.7] text-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
