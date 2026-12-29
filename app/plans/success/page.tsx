import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Button } from "@/components/Button";
import { DoneMark } from "@/components/Icon";
import { Emblem } from "@/components/Logo";
import Message from "@/components/Message";
import { Lit } from "@/components/Title";
import { site } from "@/lib/site";
import { stripe } from "@/lib/stripe";

export const metadata: Metadata = {
  title: "Thank you",
  description: `Your training plan from ${site.name}.`,
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

/** The payment this page is about, for whoever made it: only they have its secret. */
async function paymentOf(id: unknown, secret: unknown) {
  if (typeof id !== "string" || !id || !secret) return null;
  const intent = await stripe()
    .paymentIntents.retrieve(id)
    .catch((err) => {
      console.error("[success] A payment couldn't be read:", err);
      return null;
    });
  return intent?.client_secret === secret ? intent : null;
}

export default async function CheckoutSuccessPage({ searchParams }: PageProps<"/plans/success">) {
  const { payment_intent: id, payment_intent_client_secret: secret } = await searchParams;
  const payment = await paymentOf(id, secret);
  if (payment?.status !== "succeeded" && payment?.status !== "processing") redirect("/plans?error=unpaid");

  return (
    <Message
      above={
        <div className="mb-6">
          <DoneMark big />
        </div>
      }
      title={
        <>
          You&rsquo;re <Lit color="coral">in!</Lit>
        </>
      }
      buttons={
        <>
          <Button kind="big" href="/">
            Back home
          </Button>
          <Button look="outline" kind="big" href="/contact">
            Get in touch
          </Button>
        </>
      }
      below={
        <div className="mt-10 flex justify-center">
          <Emblem width={72} color="var(--sky-deep)" />
        </div>
      }
    >
      <p className="mt-4 text-lg leading-relaxed text-slate">
        Thanks for buying <strong>{payment.metadata.planName}</strong>. {site.trainer} will reach out at <strong>{payment.receipt_email}</strong> shortly to get your ABC Trainerize plan set up.
      </p>
    </Message>
  );
}
