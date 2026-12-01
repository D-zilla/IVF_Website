import Link from "next/link";
import type { SpecialtiesSectionContent } from "@/lib/types";
import { SpecialtyCard } from "./SpecialtyCard";

export interface SpecialtiesGridProps {
  content: SpecialtiesSectionContent;
}

export function SpecialtiesGrid({ content }: SpecialtiesGridProps) {
  return (
    <section id="specialties" aria-labelledby="specialties-heading" className="bg-white">
      <div className="mx-auto max-w-site px-6 py-20 sm:py-28">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end" data-reveal>
          <div className="max-w-2xl">
            {content.eyebrow && <span className="eyebrow">{content.eyebrow}</span>}
            <h2 id="specialties-heading" className="section-title">
              {content.heading}
            </h2>
          </div>
          {content.viewAll && (
            <Link href={content.viewAll.href} className="link-arrow self-start md:self-auto">
              {content.viewAll.label} <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {content.items.map((item, i) => (
            <li
              key={item.title}
              data-reveal
              style={{ "--reveal-delay": `${i * 120}ms` } as React.CSSProperties}
            >
              <SpecialtyCard item={item} index={i} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
