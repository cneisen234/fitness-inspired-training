"use client";

import { Elements, PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { type Appearance, loadStripe } from "@stripe/stripe-js";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { COLORS } from "@/lib/colors";
import { type Buyer, buyerProblems } from "@/lib/details";
import { formatCents } from "@/lib/money";
import type { Refused } from "@/lib/refuse";
import { sendForm } from "@/lib/send";
import { Form, FormFoot, LongBox, TextBox, useForm } from "./form";
import { useKept } from "./use-kept";

/** Stripe's own card fields, in the site's look. */
const appearance: Appearance = {
  theme: "stripe",
  variables: { colorPrimary: COLORS.coral, colorText: COLORS.charcoal, colorDanger: COLORS.coralInk, fontFamily: "Nunito Sans, system-ui, sans-serif", borderRadius: "12px", spacingUnit: "4px" },
  rules: { ".Input": { borderColor: COLORS.fieldBorder } },
};

const NOBODY: Buyer = { name: "", email: "", goals: "" };
const UNCLEAR: Refused = { ok: false, unclear: true, message: "We couldn’t tell if your payment went through. Press Pay again: you won’t be charged twice." };

type Props = { planId: string; priceCents: number };

export default function CheckoutForm(props: Props) {
  // Once for the page: Stripe's own script comes with it.
  const [stripe] = useState(() => (typeof window === "undefined" ? null : loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? "")));
  return (
    <Elements stripe={stripe} options={{ mode: "payment", amount: props.priceCents, currency: "usd", appearance }}>
      <Checkout {...props} />
    </Elements>
  );
}

function Checkout({ planId, priceCents }: Props) {
  const router = useRouter();
  const stripe = useStripe();
  const elements = useElements();
  const [buyer, change] = useKept("buyer", NOBODY);
  // One checkout is one payment, however often Pay is pressed.
  const [{ id }, keep] = useKept(`checkout-${planId}`, { id: "" });
  const [isPaid, setIsPaid] = useState(false);

  const form = useForm(buyerProblems(buyer), async () => {
    if (isPaid) return;
    if (!stripe || !elements) return { ok: false, message: "The card form is still loading. Please try again in a moment." };
    const { error: cardProblem } = await elements.submit();
    if (cardProblem) return { ok: false, message: cardProblem.message ?? "Please check your card details." };

    const checkoutId = id || crypto.randomUUID();
    keep({ id: checkoutId });
    const answer = await sendForm<{ clientSecret: string; paid: boolean }>("/api/checkout/intent", "checkout", { id: checkoutId, planId, priceCents, ...buyer });
    if (!answer.ok) return answer.unclear ? UNCLEAR : answer;

    const { clientSecret } = answer;
    if (!answer.paid) {
      const { error } = await stripe.confirmPayment({
        elements,
        clientSecret,
        confirmParams: { return_url: `${window.location.origin}/plans/success`, payment_method_data: { billing_details: { name: buyer.name, email: buyer.email } } },
        redirect: "if_required",
      });
      if (error && error.payment_intent?.status !== "succeeded") {
        console.error("[checkout] The payment wasn't confirmed:", error);
        // Only these words of Stripe's are written for the person paying.
        return (error.type === "card_error" || error.type === "validation_error") && error.message ? { ok: false, message: error.message } : UNCLEAR;
      }
    }
    setIsPaid(true);
    keep({ id: "" });
    change({ goals: "" });
    router.push(`/plans/success?payment_intent=${clientSecret.split("_secret_")[0]}&payment_intent_client_secret=${clientSecret}`);
  });

  return (
    <Form form={form} pays>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextBox label="Name" name="name" required autoComplete="name" placeholder="Jamie Rivera" value={buyer.name} onChange={(name) => change({ name })} />
        <TextBox label="Email" name="email" kind="email" required placeholder="you@email.com" value={buyer.email} onChange={(email) => change({ email })} />
      </div>
      <LongBox label="Your goals" name="goals" optional rows={3} placeholder="What are you hoping to work on? Helps Ashley tailor your ABC Trainerize plan." value={buyer.goals} onChange={(goals) => change({ goals })} />
      <div>
        <p className="mb-1.5 text-sm font-bold">Payment</p>
        <div className="card-field">
          <PaymentElement options={{ layout: "tabs" }} />
        </div>
      </div>
      <FormFoot form={form} sending="Processing…" ready={Boolean(stripe) && !isPaid} note="Secure payment powered by Stripe. Your card details never touch our servers.">
        Pay {formatCents(priceCents)}
      </FormFoot>
    </Form>
  );
}
