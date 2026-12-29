import { sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { reviews } from "@/lib/db/schema";
import { reviewProblems, typed } from "@/lib/details";
import { sendReviewAlert } from "@/lib/emails";
import { isOn } from "@/lib/features";
import { notifyChange } from "@/lib/pilot-light";
import { isHuman, NOT_HUMAN } from "@/lib/recaptcha";
import { refuse } from "@/lib/refuse";

/** Saves a review, waiting for Ashley to approve it in Pilot Light. */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body) return refuse(400, { message: "Something went wrong. Please try again." });
  // Only a bot fills in the box people can't see: it's thanked, and nothing is saved.
  if (typed(body.company)) return Response.json({ ok: true });

  const review = { name: typed(body.name), email: typed(body.email), duration: typed(body.duration), message: typed(body.message), rating: Number(body.rating) };
  const problems = reviewProblems(review);
  if (Object.keys(problems).length) return refuse(400, { message: "Some boxes need attention.", problems });
  if (!(await isHuman(request, body.token, "review"))) return refuse(400, { message: NOT_HUMAN, refresh: true });

  const { name, email, duration, message, rating } = review;
  let id: string;
  try {
    if (!(await isOn("reviews"))) return refuse(404, { message: "Reviews aren’t open right now." });
    [{ id }] = await db
      .insert(reviews)
      // At the end of Ashley's own order.
      .values({ name, rating, body: message, duration: duration || null, email: email || null, sort: sql`(select coalesce(max(${reviews.sort}), -1) + 1 from ${reviews})` })
      .returning({ id: reviews.id });
  } catch (err) {
    console.error("[reviews] A review couldn't be saved:", err);
    return refuse(500, { message: "Your review couldn’t be saved. Please try again in a moment." });
  }

  // It's saved: trouble with either must not make it look failed.
  await Promise.all([
    sendReviewAlert(review),
    notifyChange({ type: "review.submitted", ref: { table: "reviews", id }, key: `review.submitted:${id}` }).catch((err) => console.error("[reviews] Pilot Light couldn't be updated about a review:", err)),
  ]);
  return Response.json({ ok: true });
}
