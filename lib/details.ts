// What a visitor types, and what's wrong with it, by box: the same rules at the box and on the server.

import { notSure, services } from "@/lib/site";

export type Problems = Record<string, string>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** The most characters. Goals: as many as Stripe keeps with a payment. */
const MOST = { name: 100, email: 254, phone: 40, duration: 100, goals: 500, message: 5000 } as const;

/** A value from a browser as clean text: "" when it isn't text at all. */
export const typed = (v: unknown): string => (typeof v === "string" ? v.replace(/\r\n?/g, "\n").trim() : "");

function check(values: Partial<Record<keyof typeof MOST, string>>, needed: Problems): Problems {
  const problems: Problems = {};
  const email = typed(values.email);
  if (email && !EMAIL.test(email)) problems.email = "Enter an email address, like name@example.com.";
  for (const [box, missing] of Object.entries(needed)) if (!typed(values[box as keyof typeof MOST])) problems[box] = missing;
  for (const [box, most] of Object.entries(MOST)) {
    const over = typed(values[box as keyof typeof MOST]).length - most;
    if (over > 0) problems[box] = `Shorten this by ${over} ${over === 1 ? "character" : "characters"}.`;
  }
  return problems;
}

export const INTERESTS = [...services, notSure].map((s) => s.interest);

export type Contact = { name: string; email: string; phone: string; interest: string; message: string };

export const contactProblems = (c: Contact): Problems => check(c, { name: "Enter your name.", email: "Enter your email, so Ashley can answer.", message: "Tell Ashley a little about your goals." });

export const MOST_STARS = 5;

export type NewReview = { name: string; email: string; duration: string; message: string; rating: number };

export function reviewProblems(r: NewReview): Problems {
  const problems = check(r, { name: "Enter your name.", message: "Write a few words for your review." });
  if (!Number.isInteger(r.rating) || r.rating < 1 || r.rating > MOST_STARS) problems.rating = "Choose a star rating.";
  return problems;
}

export type Buyer = { name: string; email: string; goals: string };

export const buyerProblems = (b: Buyer): Problems => check(b, { name: "Enter your name.", email: "Enter your email, so Ashley can reach you." });
