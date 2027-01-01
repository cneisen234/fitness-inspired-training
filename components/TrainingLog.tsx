import { shortCents } from "@/lib/money";
import type { PlanForSale } from "@/lib/plans";
import { site } from "@/lib/site";
import { Button } from "./Button";
import { Seen } from "./Seen";
import Title from "./Title";

/** Two or four stand in twos, any other number in threes. */
const isInTwos = (count: number) => count === 2 || count === 4;

/** Her training log, filled in by what she saves in Pilot Light. One plan: it lies open on it. More: a page each, all the same. */
export function TrainingLog({ plans }: { plans: PlanForSale[] }) {
  if (plans.length === 1) return <OpenLog plan={plans[0]} />;
  return (
    <Seen className={`log-pads ${isInTwos(plans.length) ? "log-two" : "log-three"}`}>
      {plans.map((plan) => (
        <article key={plan.id} className="log-pad">
          <div className="log-coil" aria-hidden="true" />
          <Title as="h2" look="card">
            {plan.name}
          </Title>
          <p className="log-tagline">{plan.tagline}</p>
          <Price cents={plan.priceCents} />
          <p className="pb-5 leading-relaxed text-slate">{plan.description}</p>
          <Included features={plan.features} />
          <div className="pt-6">
            <GetPlan plan={plan} wide />
          </div>
        </article>
      ))}
    </Seen>
  );
}

function OpenLog({ plan }: { plan: PlanForSale }) {
  return (
    <Seen className="log-open">
      <div className="log-leaf log-left">
        <Title as="h2" look="part">
          {plan.name}
        </Title>
        {plan.tagline && <p className="log-tagline">{plan.tagline}</p>}
        <Price cents={plan.priceCents} />
        {plan.description && <p className="mb-7 leading-relaxed text-slate">{plan.description}</p>}
        <GetPlan plan={plan} />
      </div>
      <div className="log-rings" aria-hidden="true" />
      <div className="log-leaf log-right">
        <h3 className="log-heading">In your plan</h3>
        <Included features={plan.features} />
        <p className="log-sign">{site.trainer} reaches out to set up your plan.</p>
      </div>
    </Seen>
  );
}

const Price = ({ cents }: { cents: number }) => (
  <p className="log-price">
    {shortCents(cents)} <span className="font-body text-base font-semibold tracking-normal text-stone">one-time</span>
  </p>
);

/** Each thing in the plan, checked off in pen, one after the other. */
const Included = ({ features }: { features: string[] }) => (
  <ul className="log-list">
    {features.map((feature, i) => (
      <li key={feature} style={{ "--nth": i }}>
        <svg viewBox="0 0 36 34" aria-hidden="true">
          <path d="M4 19q6 4 8 11Q18 12 33 3" pathLength={1} />
        </svg>
        {feature}
      </li>
    ))}
  </ul>
);

const GetPlan = ({ plan, wide = false }: { plan: PlanForSale; wide?: boolean }) => (
  <Button kind="big" wide={wide} href={`/plans/checkout?plan=${plan.id}`} aria-label={`Get this plan: ${plan.name}`}>
    Get this plan
  </Button>
);
