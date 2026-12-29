import { contactProblems, INTERESTS, typed } from "@/lib/details";
import { sendContact } from "@/lib/emails";
import { isHuman, NOT_HUMAN } from "@/lib/recaptcha";
import { refuse } from "@/lib/refuse";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body) return refuse(400, { message: "Something went wrong. Please try again." });
  // Only a bot fills in the box people can't see: it's thanked, and nothing is sent.
  if (typed(body.company)) return Response.json({ ok: true });

  const interest = INTERESTS.find((i) => i === body.interest) ?? INTERESTS[0];
  const contact = { name: typed(body.name), email: typed(body.email), phone: typed(body.phone), interest, message: typed(body.message) };
  const problems = contactProblems(contact);
  if (Object.keys(problems).length) return refuse(400, { message: "Some boxes need attention.", problems });
  if (!(await isHuman(request, body.token, "contact"))) return refuse(400, { message: NOT_HUMAN, refresh: true });

  if (!(await sendContact(contact))) return refuse(502, { message: "Your message couldn’t be sent right now. Please try again in a moment." });
  return Response.json({ ok: true });
}
