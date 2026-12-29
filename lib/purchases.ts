// A purchase is saved as pending, then its card is charged. Stripe's messages make it paid, or take a refused one away.

import "server-only";
import { and, eq, sql } from "drizzle-orm";
import type Stripe from "stripe";
import { db } from "@/lib/db";
import { plans, purchases } from "@/lib/db/schema";
import type { Buyer } from "@/lib/details";
import { stripe } from "@/lib/stripe";

type Plan = Pick<typeof plans.$inferSelect, "id" | "name" | "priceCents">;

/** `id`: the checkout's own, the same however often Pay is pressed, so it's one purchase and one payment. */
export async function startPurchase(id: string, plan: Plan, buyer: Buyer): Promise<Stripe.PaymentIntent> {
  const intent = await stripe().paymentIntents.create(
    { amount: plan.priceCents, currency: "usd", automatic_payment_methods: { enabled: true }, metadata: { planId: plan.id, planName: plan.name } },
    { idempotencyKey: `${id}-${plan.id}-${plan.priceCents}` },
  );
  const now = await stripe().paymentIntents.retrieve(intent.id);
  if (now.status === "succeeded" || now.status === "processing") return now;

  const details = { stripePaymentIntentId: intent.id, planId: plan.id, planName: plan.name, amountPaidCents: plan.priceCents, customerName: buyer.name, customerEmail: buyer.email, customerNote: buyer.goals || null };
  await db
    .insert(purchases)
    .values({ id, status: "pending", ...details })
    .onConflictDoUpdate({ target: purchases.id, set: details, setWhere: eq(purchases.status, "pending") });
  return stripe().paymentIntents.update(intent.id, { receipt_email: buyer.email, metadata: { customerName: buyer.name, customerEmail: buyer.email, customerNote: buyer.goals } });
}

/** The purchase, the first time Stripe says it's paid; nothing when it was written down already. */
export async function markPaid(intent: Stripe.PaymentIntent) {
  const { planId, planName, customerName, customerEmail, customerNote } = intent.metadata;
  const amountPaidCents = intent.amount_received;
  const [paid] = await db
    .insert(purchases)
    .values({
      status: "paid",
      stripePaymentIntentId: intent.id,
      // The plan may have been deleted since.
      planId: sql`(select ${plans.id} from ${plans} where ${plans.id}::text = ${planId ?? ""})`,
      planName: planName || "Plan",
      amountPaidCents,
      customerName: customerName || null,
      customerEmail: intent.receipt_email || customerEmail || "",
      customerNote: customerNote || null,
    })
    .onConflictDoUpdate({ target: purchases.stripePaymentIntentId, set: { status: "paid", amountPaidCents }, setWhere: eq(purchases.status, "pending") })
    .returning();
  return paid;
}

/** The card was refused, or the payment was called off: no sale. Pressing Pay again saves it again. */
export async function removeUnpaid(intentId: string): Promise<void> {
  await db.delete(purchases).where(and(eq(purchases.stripePaymentIntentId, intentId), eq(purchases.status, "pending")));
}

export async function markRefunded(intentId: string): Promise<void> {
  await db.update(purchases).set({ status: "refunded" }).where(eq(purchases.stripePaymentIntentId, intentId));
}
