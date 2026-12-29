import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { accentAt, Card, Note } from "@/components/Card";
import Icon from "@/components/Icon";
import { PageHead, Section } from "@/components/Page";
import Title, { BigNumber, Lit } from "@/components/Title";
import { requireFeature } from "@/lib/features";
import { formatCents } from "@/lib/money";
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

      <Section>
        {isProblem(error) && (
          <div className="mx-auto mb-8 max-w-xl text-center">
            <Note role="alert">{PROBLEMS[error]}</Note>
          </div>
        )}

        {plans.length === 0 ? (
          <div className="mx-auto max-w-xl text-center">
            <div className="divider-pulse mx-auto mb-8" />
            <Title as="h2" look="form">
              Plans are coming soon
            </Title>
            <p className="mt-3 mb-8 text-lg text-slate">
              {site.trainer} is putting together coaching packages. In the meantime, reach out and we’ll find the right way for you to train.
            </p>
            <Button href="/contact">Get in touch</Button>
          </div>
        ) : (
          <div className="mx-auto grid max-w-5xl items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
            {plans.map((plan, i) => (
              <Card key={plan.id} look="spine" accent={accentAt(i)} className="flex flex-col p-7">
                <Title as="h2" look="card">
                  {plan.name}
                </Title>
                {plan.tagline && <p className="mt-1 text-sm text-stone">{plan.tagline}</p>}
                <div className="mt-5 flex items-baseline gap-1.5">
                  <BigNumber look="price">{formatCents(plan.priceCents)}</BigNumber>
                  <span className="text-sm text-stone">one-time</span>
                </div>
                {plan.description && <p className="mt-4 leading-relaxed text-slate">{plan.description}</p>}
                {plan.features.length > 0 && (
                  <ul className="mt-5 flex-1 space-y-2.5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex gap-2.5 text-[0.97rem]">
                        <span className="mt-0.75 text-coral">
                          <Icon name="tick" size={18} line={3} />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-7">
                  <Button kind="big" wide href={`/plans/checkout?plan=${plan.id}`} aria-label={`Get this plan: ${plan.name}`}>
                    Get this plan
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </Section>
    </>
  );
}
