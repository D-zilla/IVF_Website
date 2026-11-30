import Link from "next/link";
import { TREATMENT_PAGES } from "@/content/pages";
import { FeatureIcon } from "@/components/ui/FeatureIcon";

// Infinite strip of treatment pills under the hero. The list is rendered
// twice so the -50% marquee loop is seamless; the copy is hidden from
// assistive tech and from tab order.
const ICONS: Record<string, string> = {
  "/treatments/ivf": "ivf",
  "/treatments/icsi": "icsi",
  "/treatments/iui": "iui",
  "/treatments/fertility-testing": "labs",
  "/treatments/laparoscopy-hysteroscopy": "doctors",
};

const EXTRA = [
  { path: "/international-patients", navLabel: "International patients", icon: "tourism" },
  { path: "/contact", navLabel: "Counselling support", icon: "counselling" },
  { path: "/contact", navLabel: "Reproductive wellness", icon: "wellness" },
  { path: "/contact", navLabel: "Aftercare", icon: "aftercare" },
];

export function TreatmentMarquee() {
  const items = [
    ...TREATMENT_PAGES.map((p) => ({ path: p.path, navLabel: p.navLabel, icon: ICONS[p.path] ?? "care" })),
    ...EXTRA,
  ];
  return (
    <section aria-label="Treatments we guide you through" className="py-10">
      <div className="mask-fade-x overflow-hidden">
        <div className="marquee-track flex w-max animate-marquee motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              className={`flex shrink-0 gap-4 pr-4 motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:px-4 ${copy === 1 ? "motion-reduce:hidden" : ""}`}
              aria-hidden={copy === 1 || undefined}
            >
              {items.map((item) => (
                <li key={`${copy}-${item.navLabel}`}>
                  <Link
                    href={item.path}
                    tabIndex={copy === 1 ? -1 : undefined}
                    className="group inline-flex items-center gap-3 whitespace-nowrap rounded-pill bg-white py-2.5 pl-2.5 pr-5 text-[15px] font-semibold text-brand-navy shadow-[0_4px_16px_rgba(15,36,99,0.08)] ring-1 ring-brand-navy/[0.07] transition hover:-translate-y-0.5 hover:text-brand-orange hover:ring-brand-orange/40"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-orangeBg transition group-hover:bg-gradient-to-br group-hover:from-brand-amber group-hover:to-brand-orange">
                      <FeatureIcon
                        name={item.icon}
                        className="h-[18px] w-[18px] text-brand-orange transition group-hover:text-white"
                      />
                    </span>
                    {item.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
