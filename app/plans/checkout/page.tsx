import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { TextLink } from "@/components/Button";
import { Card } from "@/components/Card";
import CheckoutForm from "@/components/CheckoutForm";
import { Section } from "@/components/Page";
import Title, { BigNumber, Eyebrow, FormHead } from "@/components/Title";
import { requireFeature } from "@/lib/features";
import { formatCents } from "@/lib/money";
import { planForSale } from "@/lib/plans";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Checkout",
  description: `Buy a training plan from ${site.name}.`,
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function CheckoutPage({ searchParams }: PageProps<"/plans/checkout">) {
  await requireFeature("shop");
  const { plan: planId } = await searchParams;
  if (typeof planId !== "string") redirect("/plans");
  const plan = await planForSale(planId);
  if (!plan) redirect("/plans?error=unavailable");

  return (
    <Section>
      <TextLink look="back" href="/plans">
        <span aria-hidden="true">←</span> All plans
      </TextLink>

      <div className="mx-auto mt-6 grid max-w-5xl items-start gap-8 lg:grid-cols-5">
        <Card look="spine" accent="coral" className="p-7 lg:col-span-2">
          <Eyebrow color="coral">Your plan</Eyebrow>
          <div className="mt-2">
            <Title as="h1" look="card">
              {plan.name}
            </Title>
          </div>
          {plan.tagline && <p className="mt-1 text-sm text-stone">{plan.tagline}</p>}
          {plan.features.length > 0 && (
            <ul className="mt-5 space-y-2 text-sm">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-2">
                  <span aria-hidden="true" className="text-coral">
                    ✓
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-6 flex items-baseline justify-between border-t border-border pt-5">
            <span className="text-sm font-bold text-stone">Total (one-time)</span>
            <BigNumber look="total">{formatCents(plan.priceCents)}</BigNumber>
          </div>
        </Card>

        <Card look="panel" accent="sky" className="p-7 md:p-9 lg:col-span-3">
          <FormHead title="Checkout" look="card">After payment, Ashley reaches out personally to build your ABC Trainerize plan.</FormHead>
          <CheckoutForm planId={plan.id} priceCents={plan.priceCents} />
        </Card>
      </div>
    </Section>
  );
}
