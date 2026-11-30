"use client";

import { useState } from "react";
import type { ReviewsSectionContent } from "@/lib/types";
import { ChevronLeftIcon, ChevronRightIcon, StarIcon } from "@/components/ui/icons";

export interface ReviewsCarouselProps {
  content: ReviewsSectionContent;
}

// Site rule: no pricing or cost talk anywhere, so reviews that mention it
// are left out of the rotation.
const COST_WORDS = /\b(cost|price|pricing|fee|estimate|charges?)\b/i;

/** One large editorial pull quote at a time, with quiet prev/next controls. */
export function ReviewsCarousel({ content }: ReviewsCarouselProps) {
  const reviews = content.reviews.filter((r) => !COST_WORDS.test(r.body));
  const [i, setI] = useState(0);
  const count = reviews.length;
  if (count === 0) return null;
  const r = reviews[i];
  const rating = Math.max(0, Math.min(5, Math.round(r.rating)));

  return (
    <section aria-labelledby="reviews-heading" className="bg-brand-cream py-20 sm:py-28">
      <div className="mx-auto max-w-[900px] px-6 text-center">
        <div data-reveal>
          {content.eyebrow && <span className="eyebrow">{content.eyebrow}</span>}
          <h2 id="reviews-heading" className="sr-only">
            {content.heading}
          </h2>
        </div>
        <figure key={i} className="animate-fade-up" aria-live="polite">
          <div role="img" aria-label={`Rating: ${rating} out of 5`} className="mb-8 flex justify-center gap-1">
            {Array.from({ length: 5 }).map((_, n) => (
              <StarIcon key={n} className={`h-4 w-4 ${n < rating ? "fill-brand-orange" : "fill-brand-line"}`} />
            ))}
          </div>
          <blockquote className="mb-10 font-serif text-[24px] leading-[1.45] text-brand-navy sm:text-[32px]">
            &ldquo;{r.body.replace(/\s*🙏\s*$/u, "")}&rdquo;
          </blockquote>
          <figcaption className="text-[15px] text-muted">
            <span className="font-semibold text-brand-navy">{r.author}</span>
            {r.sourceLabel && <span> · {r.sourceLabel} review</span>}
          </figcaption>
        </figure>
        {count > 1 && (
          <div className="mt-10 flex items-center justify-center gap-6">
            <button
              type="button"
              aria-label="Previous review"
              onClick={() => setI((n) => (n - 1 + count) % count)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-navy/20 text-brand-navy transition hover:border-brand-navy hover:bg-white"
            >
              <ChevronLeftIcon className="h-3 w-3 fill-current" aria-hidden="true" />
            </button>
            <span className="font-serif text-[15px] italic text-muted">
              {i + 1} / {count}
            </span>
            <button
              type="button"
              aria-label="Next review"
              onClick={() => setI((n) => (n + 1) % count)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-navy/20 text-brand-navy transition hover:border-brand-navy hover:bg-white"
            >
              <ChevronRightIcon className="h-3 w-3 fill-current" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
