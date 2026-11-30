import Link from "next/link";
import type { SpecialtiesSectionContent } from "@/lib/types";
import { SpecialtyCard } from "./SpecialtyCard";

export interface SpecialtiesGridProps {
  content: SpecialtiesSectionContent;
}

export function SpecialtiesGrid({ content }: SpecialtiesGridProps) {
  return (
    <section id="specialties" aria-labelledby="specialties-heading" className="bg-white">
      <div className="mx-auto max-w-site px-6 py-16 sm:py-20">
        <div className="mx-auto mb-12 max-w-3xl text-center" data-reveal>
          {content.eyebrow && <span className="eyebrow">{content.eyebrow}</span>}
          <h2 id="specialties-heading" className="section-title">
            {content.heading}
          </h2>
        </div>
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {content.items.map((item, i) => (
            <li
              key={item.title}
              data-reveal
              style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties}
            >
              <SpecialtyCard item={item} />
            </li>
          ))}
        </ul>
        {content.viewAll && (
          <div className="mt-12 flex justify-center" data-reveal>
            <Link href={content.viewAll.href} className="btn-primary group">
              {content.viewAll.label}
              <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
