import Link from "next/link";
import type { DoctorsSectionContent } from "@/lib/types";
import { DoctorCard } from "./DoctorCard";

export interface DoctorsGridProps {
  content: DoctorsSectionContent;
}

export function DoctorsGrid({ content }: DoctorsGridProps) {
  return (
    <section aria-labelledby="doctors-heading" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-site px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center" data-reveal>
          {content.eyebrow && <span className="eyebrow">{content.eyebrow}</span>}
          <h2 id="doctors-heading" className="section-title">
            {content.heading}
          </h2>
        </div>
        <ul className="mx-auto mb-9 grid max-w-4xl grid-cols-2 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {content.doctors.map((doctor, i) => (
            <li
              key={doctor.name}
              data-reveal
              style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties}
            >
              <DoctorCard doctor={doctor} />
            </li>
          ))}
        </ul>
        {content.viewAll && (
          <div className="flex justify-center" data-reveal>
            <Link href={content.viewAll.href} className="btn-primary">
              {content.viewAll.label}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
