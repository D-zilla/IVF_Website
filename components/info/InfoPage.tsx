import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { CTASection } from "@/components/sections/CTASection";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { CalendarIcon, WhatsAppIcon } from "@/components/ui/icons";
import homeContent from "@/content/home.json";
import { getInfoPage } from "@/content/pages";
import { breadcrumbListSchema, faqPageSchema, medicalWebPageSchema } from "@/lib/schema";
import type { CTASectionContent, InfoPageContent, InfoSection } from "@/lib/types";
import { RichText } from "./RichText";

const BOOKING_URL = "https://calendly.com/alchemyivfnepal/30min";
const WHATSAPP_URL = "https://wa.me/9779828528805";
const cta = (homeContent as { cta: CTASectionContent }).cta;

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export function InfoPage({ page, children }: { page: InfoPageContent; children?: React.ReactNode }) {
  const crumbs = [
    { name: "Home", url: "/" },
    ...(page.parent ? [{ name: page.parent.name, url: page.parent.href }] : []),
    { name: page.navLabel, url: page.path },
  ];
  const related = (page.related ?? []).map(getInfoPage).filter((p): p is InfoPageContent => Boolean(p));

  return (
    <>
      {/* Hero */}
      <section className="bg-warm relative isolate overflow-hidden pb-12 pt-8 sm:pb-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <span className="absolute -right-24 -top-24 h-[360px] w-[360px] animate-blob rounded-full bg-brand-amber/35 blur-3xl" />
          <span className="absolute -bottom-40 left-[-60px] h-[300px] w-[300px] animate-blob rounded-full bg-brand-sky/20 blur-3xl [animation-delay:-9s]" />
        </div>
        <div className="mx-auto max-w-site px-6">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-1.5">
              {crumbs.map((c, i) => (
                <li key={c.url} className="flex items-center gap-1.5">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {i < crumbs.length - 1 ? (
                    <Link href={c.url} className="hover:text-brand-orange">
                      {c.name}
                    </Link>
                  ) : (
                    <span aria-current="page" className="font-medium text-ink">
                      {c.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:items-start">
            <div className="animate-fade-up">
              <p className="eyebrow bg-white/80">
                {page.eyebrow}
              </p>
              <h1 className="mb-5 text-[34px] font-extrabold leading-[1.1] tracking-[-0.02em] text-brand-navy sm:text-[48px]">
                {page.title}
              </h1>
              <p className="mb-8 max-w-[680px] text-[17px] leading-relaxed text-muted">
                <RichText text={page.intro} />
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href={BOOKING_URL}
                  className="btn-primary"
                >
                  <CalendarIcon className="h-[18px] w-[18px] fill-white" aria-hidden="true" />
                  Book a free consultation
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-light !text-brand-green"
                >
                  <WhatsAppIcon className="h-[18px] w-[18px]" aria-hidden="true" />
                  Ask on WhatsApp
                </a>
              </div>
            </div>

            {page.facts && page.facts.length > 0 && (
              <aside
                aria-labelledby="facts-heading"
                className="animate-fade-up overflow-hidden rounded-[20px] bg-white shadow-lift ring-1 ring-black/[0.04] [animation-delay:150ms]"
              >
                <div className="flex items-center gap-3 bg-navy-rich px-6 py-4">
                  <span className="h-6 w-1 rounded-full bg-brand-orange" aria-hidden="true" />
                  <h2 id="facts-heading" className="text-base font-bold tracking-wide text-white">
                    At a glance
                  </h2>
                </div>
                <dl className="space-y-1 p-3">
                  {page.facts.map((f) => (
                    <div key={f.label} className="flex items-start gap-4 rounded-card px-3 py-3 transition hover:bg-brand-orangeBg">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-amber to-brand-orange text-white shadow-glow">
                        <FactIcon label={f.label} />
                      </span>
                      <div className="min-w-0">
                        <dt className="text-[12px] font-semibold uppercase tracking-[0.08em] text-brand-orange">{f.label}</dt>
                        <dd className="mt-0.5 text-[15px] font-semibold leading-snug text-brand-navy">
                          {f.value.split(" · ").map((part) => (
                            <span key={part} className="block">
                              {part}
                            </span>
                          ))}
                        </dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </aside>
            )}
          </div>
        </div>
      </section>

      {children}

      {/* Body */}
      <article className="bg-white py-14">
        <div className="mx-auto grid max-w-site grid-cols-1 gap-12 px-6 lg:grid-cols-[220px_minmax(0,1fr)]">
          {page.sections.length > 2 && (
            <nav aria-label="On this page" className="hidden lg:block">
              <div className="sticky top-28">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-subtle">On this page</p>
                <ul className="space-y-2 text-sm">
                  {page.sections.map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="block border-l-2 border-transparent pl-3 text-muted transition hover:border-brand-orange hover:text-brand-orange">
                        {s.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
          )}
          <div className="min-w-0 max-w-[760px] lg:col-start-2">
            {page.sections.map((s) => (
              <Section key={s.id} section={s} />
            ))}

            {page.sources && page.sources.length > 0 && (
              <section aria-labelledby="sources-heading" className="mt-12 border-t border-[#eee] pt-6">
                <h2 id="sources-heading" className="mb-3 text-base font-bold">
                  Sources
                </h2>
                <ul className="list-disc space-y-1 pl-5 text-sm text-muted">
                  {page.sources.map((src) => (
                    <li key={src.url}>
                      <a href={src.url} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">
                        {src.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <p className="mt-10 text-sm text-subtle">
              Last updated {formatDate(page.updated)}.
              {page.medical &&
                " This page is general information, not medical advice. Your doctor will recommend what suits your situation after an assessment."}
            </p>
          </div>
        </div>
      </article>

      {page.faq && page.faq.items.length > 0 && <FAQAccordion content={page.faq} />}

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="bg-gradient-to-b from-white via-brand-orangeBg/60 to-white py-16">
          <div className="mx-auto max-w-site px-6">
            <div className="mb-10 text-center" data-reveal>
              <span className="eyebrow">Keep reading</span>
              <h2 id="related-heading" className="section-title !text-[28px] sm:!text-[36px]">
                Related reading
              </h2>
            </div>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r, i) => (
                <li
                  key={r.path}
                  data-reveal
                  style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties}
                >
                  <Link href={r.path} className="card-lift group flex h-full flex-col p-6">
                    <span className="mb-2 text-lg font-bold text-brand-navy">{r.navLabel}</span>
                    <span className="text-sm leading-relaxed text-muted">{r.cardSummary}</span>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand-orange">Read more <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CTASection content={cta} />

      <JsonLd data={medicalWebPageSchema(page)} id="ld-webpage" />
      <JsonLd data={breadcrumbListSchema(crumbs)} id="ld-breadcrumb" />
      {page.faq && page.faq.items.length > 0 && <JsonLd data={faqPageSchema(page.faq)} id="ld-faq" />}
    </>
  );
}

function Section({ section: s }: { section: InfoSection }) {
  return (
    <section id={s.id} aria-labelledby={`${s.id}-h`} className="mb-12 scroll-mt-28" data-reveal>
      <h2 id={`${s.id}-h`} className="mb-4 flex items-center gap-3 text-2xl font-extrabold tracking-[-0.01em] text-brand-navy sm:text-[30px]">
        <span aria-hidden="true" className="h-7 w-1.5 shrink-0 rounded-full bg-gradient-to-b from-brand-amber to-brand-orange" />
        {s.heading}
      </h2>
      {s.paragraphs?.map((p, i) => (
        <p key={i} className="mb-4 text-[16.5px] leading-relaxed text-muted">
          <RichText text={p} />
        </p>
      ))}
      {s.bullets && (
        <ul className="mb-4 list-disc space-y-2 pl-6 text-[16.5px] leading-relaxed text-muted marker:text-brand-orange">
          {s.bullets.map((b, i) => (
            <li key={i}>
              <RichText text={b} />
            </li>
          ))}
        </ul>
      )}
      {s.steps && (
        <ol className="mb-4 space-y-4">
          {s.steps.map((st, i) => (
            <li key={i} className="flex gap-4 rounded-2xl p-3 transition hover:bg-brand-orangeBg">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-amber to-brand-orange font-extrabold text-white shadow-glow">
                {i + 1}
              </span>
              <div>
                <h3 className="mb-1 text-lg font-bold text-brand-navy">{st.title}</h3>
                <p className="text-[16px] leading-relaxed text-muted">
                  <RichText text={st.text} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      )}
      {s.table && (
        <div className="mb-4 overflow-x-auto rounded-2xl ring-1 ring-brand-navy/10">
          <table className="w-full min-w-[520px] border-collapse text-left text-[15px]">
            {s.table.caption && <caption className="p-3 text-left text-sm text-subtle">{s.table.caption}</caption>}
            <thead className="bg-brand-navy">
              <tr>
                {s.table.columns.map((c) => (
                  <th key={c} scope="col" className="px-4 py-3 font-semibold text-white">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {s.table.rows.map((row, i) => (
                <tr key={i} className="border-t border-[#eee] align-top transition even:bg-surface-alt hover:bg-brand-orangeBg">
                  {row.map((cell, j) =>
                    j === 0 ? (
                      <th key={j} scope="row" className="px-4 py-3 font-semibold text-ink">
                        <RichText text={cell} />
                      </th>
                    ) : (
                      <td key={j} className="px-4 py-3 text-muted">
                        <RichText text={cell} />
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {s.after && (
        <p className="text-[16.5px] leading-relaxed text-muted">
          <RichText text={s.after} />
        </p>
      )}
    </section>
  );
}

/** Picks a small icon for an "At a glance" row from its label. */
function FactIcon({ label }: { label: string }) {
  const l = label.toLowerCase();
  const common = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, className: "h-5 w-5", "aria-hidden": true };
  if (/time|cycle|duration|recovery|long|under|over|35|40/.test(l))
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    );
  if (/contact|phone|call/.test(l))
    return (
      <svg {...common}>
        <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
      </svg>
    );
  if (/where|based|location|kathmandu/.test(l))
    return (
      <svg {...common}>
        <path d="M12 21s-7-7.5-7-12a7 7 0 0 1 14 0c0 4.5-7 12-7 12z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    );
  if (/who|citizen|famil|patients|help/.test(l))
    return (
      <svg {...common}>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20a6 6 0 0 1 12 0" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M16 14.5a5 5 0 0 1 5 5" />
      </svg>
    );
  if (/first step|step|start/.test(l))
    return (
      <svg {...common}>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    );
  if (/procedure|laparoscopy|hysteroscopy|treat|option/.test(l))
    return (
      <svg {...common}>
        <path d="M6 3v6a4 4 0 0 0 8 0V3" />
        <path d="M10 13v3a4 4 0 0 0 8 0v-2" />
        <circle cx="18" cy="12" r="2" />
      </svg>
    );
  if (/experience|year/.test(l))
    return (
      <svg {...common}>
        <path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z" />
      </svg>
    );
  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12.5l2.5 2.5L16 9.5" />
    </svg>
  );
}
