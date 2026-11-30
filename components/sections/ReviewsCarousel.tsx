import type { ReviewsSectionContent } from "@/lib/types";
import { ReviewCard } from "./ReviewCard";

export interface ReviewsCarouselProps {
  content: ReviewsSectionContent;
}

/**
 * Auto-scrolling wall of reviews. The list is rendered twice for a seamless
 * loop; the second copy is hidden from assistive tech. It pauses on hover,
 * and with reduced motion it becomes a plain horizontal scroller.
 */
export function ReviewsCarousel({ content }: ReviewsCarouselProps) {
  const reviews = content.reviews;
  return (
    <section aria-labelledby="reviews-heading" className="overflow-hidden bg-gradient-to-b from-white via-brand-orangeBg/60 to-white py-16 sm:py-20">
      <div className="mx-auto max-w-site px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center" data-reveal>
          {content.eyebrow && <span className="eyebrow">{content.eyebrow}</span>}
          <h2 id="reviews-heading" className="section-title">
            {content.heading}
          </h2>
        </div>
      </div>
      <div className="mask-fade-x motion-reduce:overflow-x-auto" data-reveal>
        <div className="marquee-track flex w-max animate-marquee-slow py-4">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1 || undefined}
              className={`flex shrink-0 gap-6 pr-6 ${copy === 1 ? "motion-reduce:hidden" : "motion-reduce:pl-6"}`}
            >
              {reviews.map((r) => (
                <li key={`${copy}-${r.author}`} className="w-[300px] shrink-0 sm:w-[360px]">
                  <ReviewCard review={r} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
