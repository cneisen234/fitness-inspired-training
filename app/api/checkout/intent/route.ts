import { type Buyer, buyerProblems, typed } from "@/lib/details";
import { isOn } from "@/lib/features";
import { planForSale } from "@/lib/plans";
import { startPurchase } from "@/lib/purchases";
import { isHuman, NOT_HUMAN } from "@/lib/recaptcha";
import { refuse } from "@/lib/refuse";

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

/** Starts a plan's payment. The price is always the database's; the page's own is only compared. */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const id = typed(body?.id);
  if (!UUID.test(id)) return refuse(400, { message: "Something went wrong, and nothing was charged. Please refresh the page and try again.", refresh: true });

  const buyer: Buyer = { name: typed(body.name), email: typed(body.email), goals: typed(body.goals) };
  const problems = buyerProblems(buyer);
  if (Object.keys(problems).length) return refuse(400, { message: "Please check your details.", problems });

  if (!(await isHuman(request, body.token, "checkout"))) return refuse(400, { message: NOT_HUMAN, refresh: true });

  try {
    if (!(await isOn("shop"))) return refuse(404, { message: "Plans aren’t available right now." });
    const plan = await planForSale(typed(body.planId));
    if (!plan) return refuse(409, { message: "That plan isn’t available right now, and nothing was charged." });
    if (plan.priceCents !== Number(body.priceCents)) return refuse(409, { message: "This plan’s price just changed, and nothing was charged. Refresh the page to see the new price.", refresh: true });

    const { client_secret: clientSecret, status } = await startPurchase(id, plan, buyer);
    return Response.json({ ok: true, clientSecret, paid: status === "succeeded" || status === "processing" });
  } catch (err) {
    console.error("[checkout] A payment couldn't be started:", err);
    return refuse(502, { message: "The payment couldn’t be started, and nothing was charged. Please try again in a moment." });
  }
}
