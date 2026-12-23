import { Star } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { AuthenticatedReview } from "@/types/domain";
import { SectionHeader } from "@/components/ui/BrandMarks";

/**
 * Section 12: Community & Reviews
 * Strictly hidden until authentic verified guest reviews exist in Supabase
 * and siteConfig.features.showPublicReviews is enabled in live mode.
 * NEVER renders fabricated reviews, ratings, or identities.
 */
export function ReviewsPlaceholderSection({
  reviews = [],
}: {
  reviews?: AuthenticatedReview[];
}) {
  if (!siteConfig.features.showPublicReviews || reviews.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="verified-reviews-heading" className="bg-[#F5EFE4] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Verified Guest Stories"
          title={<span id="verified-reviews-heading">Voices from the Atlantic.</span>}
        />

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {reviews.map((rev) => (
            <blockquote
              key={rev.id}
              className="flex flex-col justify-between border border-[#17252B]/12 bg-[#FAF8F3] p-7"
            >
              <div className="space-y-4">
                <div className="flex gap-1 text-[#E9B65C]" aria-label={`${rev.rating} out of 5 stars`}>
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="font-editorial text-lg leading-relaxed text-[#17252B]">
                  “{rev.quote}”
                </p>
              </div>
              <footer className="mt-6 border-t border-[#17252B]/10 pt-4 text-xs text-[#46575E]">
                <strong className="text-[#17252B]">{rev.guestName}</strong> · {rev.country} ·{" "}
                {rev.stayPeriod}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
