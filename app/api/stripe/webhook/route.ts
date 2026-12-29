// Stripe's messages about plan payments: the word that counts for whether a purchase is paid.

import type Stripe from "stripe";
import { sendPurchase } from "@/lib/emails";
import { notifyChange } from "@/lib/pilot-light";
import { markPaid, markRefunded, removeUnpaid } from "@/lib/purchases";
import { stripe } from "@/lib/stripe";

export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const signature = request.headers.get("stripe-signature");
  if (!secret) {
    console.error("[stripe webhook] STRIPE_WEBHOOK_SECRET is not set.");
    return new Response(null, { status: 500 });
  }
  let event: Stripe.Event;
  try {
    event = stripe().webhooks.constructEvent(await request.text(), signature ?? "", secret);
  } catch (err) {
    console.error("[stripe webhook] A message Stripe didn't sign:", err);
    return new Response(null, { status: 400 });
  }

  try {
    if (event.type === "payment_intent.succeeded") await onPaid(event.data.object);
    if (event.type === "payment_intent.payment_failed" || event.type === "payment_intent.canceled") await removeUnpaid(event.data.object.id);
    if (event.type === "charge.refunded") await onRefund(event.data.object);
  } catch (err) {
    console.error("[stripe webhook] It wasn't handled, so Stripe sends it again:", err);
    return new Response(null, { status: 500 });
  }
  return new Response(null, { status: 200 });
}

async function onPaid(intent: Stripe.PaymentIntent) {
  const paid = await markPaid(intent);
  if (!paid) return;
  const { id, planName, amountPaidCents: amountCents, customerName: name, customerEmail: email, customerNote: goals } = paid;
  // The purchase is saved: trouble with either must not make it look failed.
  await Promise.all([
    notifyChange({ type: "plan.purchased", ref: { table: "purchases", id }, key: `plan.purchased:${id}` }).catch((err) => console.error("[stripe webhook] Pilot Light couldn't be updated about a purchase:", err)),
    sendPurchase({ planName, amountCents, name, email, goals }),
  ]);
}

/** Only once all of it went back: with a part refunded, it stays paid. */
async function onRefund({ refunded, payment_intent: intent }: Stripe.Charge) {
  const id = typeof intent === "string" ? intent : intent?.id;
  if (refunded && id) await markRefunded(id);
}
