import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-site flex-col items-center px-6 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-brand-orange">404</p>
      <h1 className="mt-3 text-3xl font-bold text-brand-navy sm:text-4xl">We couldn&apos;t find that page</h1>
      <p className="mt-4 max-w-xl text-base text-ink-muted">
        The page may have moved. You can head back to the home page, or contact us for a free, confidential
        fertility consultation.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="rounded-full bg-brand-orange px-6 py-3 font-semibold text-white transition hover:bg-brand-orangeDark"
        >
          Go to home page
        </Link>
        <Link
          href="/contact"
          className="rounded-full border border-brand-navy px-6 py-3 font-semibold text-brand-navy transition hover:bg-brand-navy hover:text-white"
        >
          Contact us
        </Link>
      </div>
    </section>
  );
}
