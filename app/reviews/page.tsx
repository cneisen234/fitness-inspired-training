import type { Metadata } from "next";
import { Card } from "@/components/Card";
import { EndBand, PageHead, Section, SectionHead } from "@/components/Page";
import ReviewForm from "@/components/ReviewForm";
import ReviewList from "@/components/ReviewList";
import { FormHead, Lit } from "@/components/Title";
import { requireFeature } from "@/lib/features";
import { getApprovedReviews } from "@/lib/reviews";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Reviews",
  description: `Read what clients say about training with ${site.trainer} at ${site.name} — and share your own experience.`,
};

export const dynamic = "force-dynamic";

export default async function Reviews() {
  await requireFeature("reviews");
  const approved = await getApprovedReviews();
  return (
    <>
      <PageHead
        eyebrow="Reviews"
        title={
          <>
            Real people, <Lit color="coral">real progress</Lit>
          </>
        }
      >
        Trained with {site.trainer}? Share how it went — your words help someone else take their first step.
      </PageHead>

      {approved.length > 0 && (
        <Section ground="paper">
          <SectionHead eyebrow="In their words" title="What clients say" look="part" />
          <div className="mt-12">
            <ReviewList reviews={approved} />
          </div>
        </Section>
      )}

      <Section ground={approved.length > 0 ? "paper" : "cream"}>
        <Card look="panel" accent="coral" className="mx-auto max-w-2xl p-7 md:p-9">
          <FormHead title="Leave a review">Ashley reads every review personally and publishes it here once approved. Spam protection keeps this for real clients only.</FormHead>
          <ReviewForm />
        </Card>
      </Section>

      <EndBand look="close">Thank you for being part of the {site.name} community.</EndBand>
    </>
  );
}
