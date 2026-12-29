// Stripe, for plans bought on the site, paid once.

import "server-only";
import Stripe from "stripe";
import { SECOND } from "@/lib/dates";

let client: Stripe | null = null;

/** Made at its first use, so a build needs no key. */
export function stripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set: add her Stripe secret key to .env.local.");
  client ??= new Stripe(key, { timeout: 15 * SECOND });
  return client;
}
