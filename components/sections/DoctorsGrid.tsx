import Link from "next/link";
import type { DoctorsSectionContent } from "@/lib/types";
import { DoctorCard } from "./DoctorCard";

export interface DoctorsGridProps {
  content: DoctorsSectionContent;
}

export function DoctorsGrid({ content }: DoctorsGridProps) {
  return (
    <section aria-labelledby="doctors-heading" className="bg-brand-cream py-20 sm:py-28">
      <div className="mx-auto max-w-site px-6">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end" data-reveal>
          <div className="max-w-2xl">
            {content.eyebrow && <span className="eyebrow">{content.eyebrow}</span>}
            <h2 id="doctors-heading" className="section-title">
              {content.heading}
            </h2>
          </div>
          {content.viewAll && (
            <Link href={content.viewAll.href} className="link-arrow self-start md:self-auto">
              {content.viewAll.label} <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {content.doctors.map((doctor, i) => (
            <li
              key={doctor.name}
              data-reveal
              style={{ "--reveal-delay": `${i * 120}ms` } as React.CSSProperties}
            >
              <DoctorCard doctor={doctor} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
