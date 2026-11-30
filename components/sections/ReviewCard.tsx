import Image from "next/image";
import type { ReviewContent } from "@/lib/types";
import { StarIcon, GoogleIcon } from "@/components/ui/icons";

export interface ReviewCardProps {
  review: ReviewContent;
}

export function ReviewCard({ review }: ReviewCardProps) {
  const rating = Math.max(0, Math.min(5, Math.round(review.rating)));
  const isGoogle = review.sourceLabel?.toLowerCase() === "google";
  return (
    <div className="card-lift relative h-full p-6">
      <span aria-hidden="true" className="text-gradient pointer-events-none absolute right-5 top-2 font-serif text-[72px] font-bold leading-none opacity-30">&ldquo;</span>
      <div className="mb-3.5 flex items-center gap-3">
        <div
          className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-gradient-to-br from-brand-amber via-brand-orange to-brand-coral text-lg font-bold text-white shadow-glow"
          aria-hidden="true"
        >
          {review.avatarLetter ?? review.author.charAt(0)}
        </div>
        <div>
          <div className="text-base font-bold text-brand-navy">{review.author}</div>
          {review.timeAgo && (
            <div className="text-[13px] text-subtle">{review.timeAgo}</div>
          )}
        </div>
        {review.sourceIconSrc ? (
          <Image
            src={review.sourceIconSrc}
            alt={review.sourceLabel ?? ""}
            width={22}
            height={22}
            sizes="22px"
            className="ml-auto"
          />
        ) : isGoogle ? (
          <GoogleIcon className="ml-auto mr-8 h-[22px] w-[22px]" aria-label="Google review" />
        ) : review.sourceLabel ? (
          <span className="ml-auto text-xs font-medium text-subtle">{review.sourceLabel}</span>
        ) : null}
      </div>
      <div
        role="img"
        className="mb-3 flex gap-[3px]"
        aria-label={`Rating: ${rating} out of 5`}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <StarIcon
            key={i}
            className={`h-5 w-5 ${i < rating ? "fill-[#FFB400]" : "fill-[#E0E0E0]"}`}
          />
        ))}
      </div>
      <p className="text-[14.5px] leading-[1.65] text-[#2a2f45]">{review.body}</p>
    </div>
  );
}
