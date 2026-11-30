import type { TrustHighlight, Stat } from "@/lib/types";
import { FeatureIcon } from "@/components/ui/FeatureIcon";

/** Row of trust badges directly under the hero (Parsley-style proof). */
export function TrustBadges({ items }: { items: TrustHighlight[] }) {
  return (
    <section aria-label="What we offer" className="border-y border-brand-line bg-white">
      <ul className="mx-auto grid max-w-site grid-cols-2 gap-x-6 gap-y-5 px-6 py-7 sm:grid-cols-3 lg:grid-cols-6">
        {items.map((h) => (
          <li key={h.title} className="flex items-center gap-3 text-[14px] font-medium text-brand-navy">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-orangeBg">
              <FeatureIcon name={h.icon ?? "care"} className="h-[18px] w-[18px] text-brand-orange" />
            </span>
            {h.title}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Large serif stats band. */
export function StatsBand({ stats, note }: { stats: Stat[]; note?: string }) {
  return (
    <section aria-label="Alchemy IVF in numbers" className="border-b border-brand-line bg-white">
      <div className="mx-auto max-w-site px-6 py-16 sm:py-20">
        <dl className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:divide-x sm:divide-brand-navy/10 sm:gap-0">
          {stats.map((s, i) => (
            <div
              key={s.label}
              data-reveal
              style={{ "--reveal-delay": `${i * 120}ms` } as React.CSSProperties}
              className="flex flex-col-reverse text-center sm:px-8"
            >
              <dt className="mt-3 text-[15px] text-muted">{s.label}</dt>
              <dd className="font-serif text-[64px] leading-none text-brand-navy sm:text-[80px]">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
        {note && <p className="mt-10 text-center text-[13px] text-subtle">{note}</p>}
      </div>
    </section>
  );
}
