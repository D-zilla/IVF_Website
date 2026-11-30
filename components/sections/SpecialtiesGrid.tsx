import Link from "next/link";
import type { SpecialtiesSectionContent } from "@/lib/types";
import { SpecialtyCard } from "./SpecialtyCard";

export interface SpecialtiesGridProps {
  content: SpecialtiesSectionContent;
}

export function SpecialtiesGrid({ content }: SpecialtiesGridProps) {
  return (
    <section id="specialties" aria-labelledby="specialties-heading" className="bg-white">
      <div className="mx-auto max-w-site px-6 py-16">
        <h2
          id="specialties-heading"
          className="mx-auto mb-11 max-w-3xl text-center text-[28px] font-bold leading-tight tracking-tight text-brand-navy sm:text-[36px]"
        >
          {content.heading}
        </h2>
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {content.items.map((item) => (
            <li key={item.title}>
              <SpecialtyCard item={item} />
            </li>
          ))}
        </ul>
        {content.viewAll && (
          <div className="mt-10 flex justify-center">
            <Link
              href={content.viewAll.href}
              className="inline-flex items-center justify-center rounded-card bg-brand-orange px-9 py-[13px] text-base font-bold text-white shadow-[0_6px_16px_rgba(239,118,35,0.28)] transition hover:-translate-y-0.5 hover:bg-brand-orangeDark"
            >
              {content.viewAll.label}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
