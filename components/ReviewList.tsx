import { MOST_STARS } from "@/lib/details";
import type { PublicReview } from "@/lib/reviews";
import { accentAt, Card } from "./Card";
import Icon from "./Icon";

export default function ReviewList({ reviews }: { reviews: PublicReview[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {reviews.map((review, i) => (
        <Card key={review.id} as="figure" look="spine" accent={accentAt(i)} className="flex flex-col p-7">
          <div role="img" aria-label={`${review.rating} out of ${MOST_STARS} stars`} className="flex items-center gap-1">
            {Array.from({ length: MOST_STARS }, (_, star) => (
              <span key={star} className={star < review.rating ? "text-amber" : "text-border"}>
                <Icon name="star" size={16} />
              </span>
            ))}
          </div>
          <blockquote className="mt-4 flex-1 text-[0.98rem] leading-relaxed">&ldquo;{review.body}&rdquo;</blockquote>
          <figcaption className="mt-5 border-t border-border pt-4">
            <span className="block text-sm font-extrabold">{review.name}</span>
            {review.duration && <span className="text-xs text-stone">{review.duration}</span>}
          </figcaption>
        </Card>
      ))}
    </div>
  );
}
