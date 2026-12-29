import "server-only";
import { asc, desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { reviews } from "@/lib/db/schema";

export type PublicReview = Pick<typeof reviews.$inferSelect, "id" | "name" | "body" | "duration" | "rating">;

/** In Ashley's own order. `limit`: only the first ones. */
export async function getApprovedReviews(limit?: number): Promise<PublicReview[]> {
  const approved = db
    .select({ id: reviews.id, name: reviews.name, body: reviews.body, duration: reviews.duration, rating: reviews.rating })
    .from(reviews)
    .where(eq(reviews.status, "approved"))
    .orderBy(asc(reviews.sort), desc(reviews.approvedAt));
  return limit ? approved.limit(limit) : approved;
}
