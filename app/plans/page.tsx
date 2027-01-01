import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Note } from "@/components/Card";
import { PageHead, Section } from "@/components/Page";
import Title, { Lit } from "@/components/Title";
import { TrainingLog } from "@/components/TrainingLog";
import { requireFeature } from "@/lib/features";
import { plansForSale } from "@/lib/plans";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Training Plans",
  description: `Coaching packages from ${site.trainer} at ${site.name} — train in person, online through ABC Trainerize, or a blend of both.`,
};

export const dynamic = "force-dynamic";

/** Why a checkout sent someone back here. */
const PROBLEMS = {
  unavailable: "That plan isn’t available right now. Please pick another or get in touch.",
  unpaid: "We couldn’t confirm a payment. If you did pay, you’ll get an email from us. Otherwise, pick your plan and try again.",
};
const isProblem = (v: unknown): v is keyof typeof PROBLEMS => typeof v === "string" && Object.hasOwn(PROBLEMS, v);

export default async function PlansPage({ searchParams }: PageProps<"/plans">) {
  await requireFeature("shop");
  const [{ error }, plans] = await Promise.all([searchParams, plansForSale()]);

  return (
    <>
      <PageHead
        eyebrow="Training Plans"
        title={
          <>
            Pick your <Lit color="coral">starting line</Lit>
          </>
        }
      >
        Coaching packages built around you — in person, online through ABC Trainerize, or a blend of both. Purchase below and {site.trainer} reaches out to set up your plan.
      </PageHead>

      <Section ground="sky">
        {isProblem(error) && (
          <div className="mx-auto mb-8 max-w-xl text-center">
            <Note role="alert">{PROBLEMS[error]}</Note>
          </div>
        )}

        {plans.length === 0 ? (
          <div className="mx-auto max-w-xl text-center">
            <Title as="h2" look="form">
              Plans are coming soon
            </Title>
            <p className="mt-3 mb-8 text-lg text-slate">
              {site.trainer} is putting together coaching packages. In the meantime, reach out and we’ll find the right way for you to train.
            </p>
            <Button href="/contact">Get in touch</Button>
          </div>
        ) : (
          <TrainingLog plans={plans} />
        )}
      </Section>
    </>
  );
}
