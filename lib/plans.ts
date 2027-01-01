import "server-only";
import { and, asc, eq, gt, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { plans } from "@/lib/db/schema";

/** A plan without a price is never sold. */
const isForSale = and(eq(plans.active, true), gt(plans.priceCents, 0));
const shown = { id: plans.id, name: plans.name, tagline: plans.tagline, description: plans.description, features: plans.features, priceCents: plans.priceCents };

/** What a visitor sees of a plan. */
export type PlanForSale = Pick<typeof plans.$inferSelect, keyof typeof shown>;

export const plansForSale = () => db.select(shown).from(plans).where(isForSale).orderBy(asc(plans.sort), asc(plans.name));

export async function planForSale(id: string) {
  // As text: an address with anything else in it is a plan that isn't there.
  const [plan] = await db.select(shown).from(plans).where(and(eq(sql`${plans.id}::text`, id), isForSale)).limit(1);
  return plan;
}
