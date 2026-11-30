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
      <section className="bg-brand-orangeBg pb-12 pt-8 sm:pb-16">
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
            <div>
              <p className="mb-4 inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-orange">
                {page.eyebrow}
              </p>
              <h1 className="mb-5 text-[34px] font-extrabold leading-tight text-brand-navy sm:text-[44px]">
                {page.title}
              </h1>
              <p className="mb-8 max-w-[680px] text-[17px] leading-relaxed text-muted">
                <RichText text={page.intro} />
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href={BOOKING_URL}
                  className="inline-flex items-center gap-2.5 rounded-card bg-brand-orange px-6 py-3.5 font-bold text-white shadow-[0_6px_16px_rgba(239,118,35,0.28)] transition hover:-translate-y-0.5 hover:bg-brand-orangeDark"
                >
                  <CalendarIcon className="h-[18px] w-[18px] fill-white" aria-hidden="true" />
                  Book a free consultation
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-card bg-white px-6 py-3.5 font-bold text-brand-green shadow-card transition hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="h-[18px] w-[18px]" aria-hidden="true" />
                  Ask on WhatsApp
                </a>
              </div>
            </div>

            {page.facts && page.facts.length > 0 && (
              <aside aria-labelledby="facts-heading" className="rounded-panel bg-white p-6 shadow-panel">
                <h2 id="facts-heading" className="mb-4 text-lg font-bold text-brand-navy">
                  At a glance
                </h2>
                <dl className="divide-y divide-[#eee]">
                  {page.facts.map((f) => (
                    <div key={f.label} className="grid grid-cols-[120px_1fr] gap-3 py-3 text-[15px]">
                      <dt className="font-semibold text-ink">{f.label}</dt>
                      <dd className="text-muted">{f.value}</dd>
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
                      <a href={`#${s.id}`} className="text-muted hover:text-brand-orange">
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
        <section aria-labelledby="related-heading" className="bg-surface-alt py-14">
          <div className="mx-auto max-w-site px-6">
            <h2 id="related-heading" className="mb-8 text-center text-2xl font-bold sm:text-3xl">
              Related reading
            </h2>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <li key={r.path}>
                  <Link
                    href={r.path}
                    className="flex h-full flex-col rounded-card bg-white p-6 shadow-card transition hover:-translate-y-1"
                  >
                    <span className="mb-2 text-lg font-bold text-brand-navy">{r.navLabel}</span>
                    <span className="text-sm leading-relaxed text-muted">{r.cardSummary}</span>
                    <span className="mt-4 text-sm font-semibold text-brand-orange">Read more →</span>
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
    <section id={s.id} aria-labelledby={`${s.id}-h`} className="mb-12 scroll-mt-28">
      <h2 id={`${s.id}-h`} className="mb-4 text-2xl font-bold text-brand-navy sm:text-[28px]">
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
            <li key={i} className="flex gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-orange font-bold text-white">
                {i + 1}
              </span>
              <div>
                <h3 className="mb-1 text-lg font-bold text-ink">{st.title}</h3>
                <p className="text-[16px] leading-relaxed text-muted">
                  <RichText text={st.text} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      )}
      {s.table && (
        <div className="mb-4 overflow-x-auto rounded-card border border-[#eee]">
          <table className="w-full min-w-[520px] border-collapse text-left text-[15px]">
            {s.table.caption && <caption className="p-3 text-left text-sm text-subtle">{s.table.caption}</caption>}
            <thead className="bg-brand-orangeBg">
              <tr>
                {s.table.columns.map((c) => (
                  <th key={c} scope="col" className="px-4 py-3 font-semibold text-ink">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {s.table.rows.map((row, i) => (
                <tr key={i} className="border-t border-[#eee] align-top">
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
