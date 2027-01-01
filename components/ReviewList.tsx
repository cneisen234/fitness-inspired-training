import { MOST_STARS } from "@/lib/details";
import type { PublicReview } from "@/lib/reviews";
import { accentAt, Card } from "./Card";
import Icon from "./Icon";

export default function ReviewList({ reviews }: { reviews: PublicReview[] }) {
  return (
    <div className="grid gap-x-8 gap-y-12 md:grid-cols-3">
      {reviews.map((review, i) => (
        <Card key={review.id} as="figure" look="sheet" accent={accentAt(i)} className="taped flex flex-col px-7 pt-9 pb-6">
          <div role="img" aria-label={`${review.rating} out of ${MOST_STARS} stars`} className="flex items-center gap-1">
            {Array.from({ length: MOST_STARS }, (_, star) => (
              <span key={star} className={star < review.rating ? "text-amber" : "text-border"}>
                <Icon name="star" size={16} />
              </span>
            ))}
          </div>
          <blockquote className="ruled mt-3 flex-1">&ldquo;{review.body}&rdquo;</blockquote>
          <figcaption className="mt-5">
            <span className="block font-extrabold">{review.name}</span>
            {review.duration && <span className="text-xs text-stone">{review.duration}</span>}
          </figcaption>
        </Card>
      ))}
    </div>
  );
}
