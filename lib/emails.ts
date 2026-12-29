// The site's emails, through SendGrid. None of them throw: each says whether SendGrid took it.

import "server-only";
import { COLORS } from "@/lib/colors";
import { SECOND } from "@/lib/dates";
import { type Contact, MOST_STARS, type NewReview } from "@/lib/details";
import { formatCents } from "@/lib/money";
import { siteEmailHeaders, type SiteEmailKind } from "@/lib/pilot-light";
import { site } from "@/lib/site";

const FONT = "font-family:'Nunito', 'Segoe UI', Helvetica, Arial, sans-serif;";
const NOTHING = "—";
const WEBSITE = new URL(site.siteUrl).hostname.replace("www.", "");

/** What people type goes into an email as words, never as HTML. */
const safe = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!).replace(/\n/g, "<br />");

/** `html`: when it's more than its words. */
type Fact = { label: string; text: string; html?: string };

type Email = {
  /** Pilot Light sorts her mail by it. */
  kind: SiteEmailKind;
  to: string | undefined;
  replyTo?: { email: string; name: string };
  subject: string;
  /** The line an inbox shows under the subject. */
  preview: string;
  label: string;
  title: string;
  intro: string;
  facts: Fact[];
  /** What someone wrote, set apart. */
  quote?: Fact;
  /** A button that answers them. */
  answer?: { email: string; name: string };
  foot: string;
};

const mailLink = (email: string): Fact["html"] => `<a href="mailto:${safe(email)}" style="color:${COLORS.skyDeep};text-decoration:none;">${safe(email)}</a>`;
const smallCaps = `font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:${COLORS.emailStone};${FONT}`;

const asText = ({ label, intro, facts, quote, foot }: Email) =>
  [`${label} — ${site.name}`, intro, facts.map((f) => `${f.label}: ${f.text}`).join("\n"), ...(quote ? [`${quote.label}:\n${quote.text}`] : []), `—\n${foot}`].join("\n\n");

const asHtml = ({ preview, label, title, intro, facts, quote, answer, foot }: Email) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="color-scheme" content="light only" />
<title>${safe(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:${COLORS.cream};">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${safe(preview)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:${COLORS.cream};padding:24px 12px;"><tr><td align="center">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:600px;max-width:100%;background-color:${COLORS.paper};border-radius:16px;overflow:hidden;border:1px solid ${COLORS.border};">
      <tr><td style="background-color:${COLORS.skyDeep};padding:28px 32px;">
        <p style="margin:0;font-size:22px;font-weight:800;letter-spacing:-0.3px;color:${COLORS.paper};${FONT}">${site.name}</p>
        <p style="margin:6px 0 0;font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:${COLORS.emailSub};${FONT}">Personal Training &middot; Est. ${site.established}</p>
      </td></tr>
      <tr><td style="height:5px;background-color:${COLORS.coral};line-height:5px;font-size:0;">&nbsp;</td></tr>
      <tr><td style="padding:32px;">
        <p style="margin:0 0 6px;font-size:12px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:${COLORS.coral};${FONT}">${safe(label)}</p>
        <h1 style="margin:0 0 8px;font-size:24px;line-height:1.2;font-weight:800;color:${COLORS.charcoal};${FONT}">${safe(title)}</h1>
        <p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:${COLORS.slate};${FONT}">${safe(intro)}</p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${facts
          .map(
            (f) => `
          <tr><td style="padding:14px 0;border-bottom:1px solid ${COLORS.border};">
            <p style="margin:0 0 3px;${smallCaps}">${safe(f.label)}</p>
            <p style="margin:0;font-size:16px;font-weight:700;color:${COLORS.charcoal};${FONT}">${f.html ?? safe(f.text)}</p>
          </td></tr>`,
          )
          .join("")}
        </table>${
          quote
            ? `
        <p style="margin:24px 0 8px;${smallCaps}">${safe(quote.label)}</p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="background-color:${COLORS.cream};border-left:4px solid ${COLORS.coral};border-radius:0 8px 8px 0;padding:16px 18px;">
          <p style="margin:0;font-size:15px;line-height:1.65;color:${COLORS.charcoal};${FONT}">${safe(quote.text)}</p>
        </td></tr></table>`
            : ""
        }${
          answer
            ? `
        <table role="presentation" cellpadding="0" cellspacing="0" style="margin:28px 0 0;"><tr><td style="border-radius:9999px;background-color:${COLORS.coral};">
          <a href="mailto:${safe(answer.email)}?subject=${encodeURIComponent(`Re: Your message to ${site.name}`)}" style="display:inline-block;padding:13px 28px;font-size:15px;font-weight:800;color:${COLORS.paper};text-decoration:none;${FONT}">Reply to ${safe(answer.name)}</a>
        </td></tr></table>`
            : ""
        }
      </td></tr>
      <tr><td style="padding:20px 32px 28px;border-top:1px solid ${COLORS.border};">
        <p style="margin:0;font-size:12px;line-height:1.6;color:${COLORS.emailStone};${FONT}">${safe(foot)}</p>
      </td></tr>
    </table>
  </td></tr></table>
</body>
</html>`;

async function send(email: Email): Promise<boolean> {
  const { kind, to, replyTo, subject } = email;
  const apiKey = process.env.SENDGRID_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from || !to) {
    console.error(`[email] A "${kind}" email wasn't sent: an address or SendGrid's key isn't set up here.`);
    return false;
  }
  try {
    const res = await fetch("https://api.sendgrid.com/v3/mail/send", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        personalizations: [{ to: [{ email: to }] }],
        from: { email: from, name: site.name },
        ...(replyTo && { reply_to: replyTo }),
        subject,
        headers: siteEmailHeaders(kind),
        content: [
          { type: "text/plain", value: asText(email) },
          { type: "text/html", value: asHtml(email) },
        ],
      }),
      signal: AbortSignal.timeout(15 * SECOND),
    });
    if (!res.ok) console.error(`[email] SendGrid refused a "${kind}" email: ${res.status}`);
    return res.ok;
  } catch (err) {
    console.error(`[email] A "${kind}" email couldn't be sent:`, err);
    return false;
  }
}

const ashleysInbox = () => process.env.CONTACT_TO_EMAIL;

export function sendContact({ name, email, phone, interest, message }: Contact): Promise<boolean> {
  return send({
    kind: "contact_form",
    to: ashleysInbox(),
    replyTo: { email, name },
    subject: `New inquiry from ${name} — ${interest}`,
    preview: `New inquiry from ${name} — ${interest}`,
    label: "New contact inquiry",
    title: "You’ve got a new message",
    intro: "Someone reached out through your website. Here are their details:",
    facts: [
      { label: "Name", text: name },
      { label: "Email", text: email, html: mailLink(email) },
      { label: "Phone", text: phone || NOTHING },
      { label: "Interested in", text: interest },
    ],
    quote: { label: "Their message", text: message },
    answer: { email, name },
    foot: `Sent from the contact form at ${WEBSITE}. You can reply directly to this email — it goes straight to ${name}.`,
  });
}

export function sendReviewAlert({ name, email, duration, message, rating }: NewReview): Promise<boolean> {
  const unlit = MOST_STARS - rating;
  const row = (stars: number, color: string) => `<span style="color:${color};font-size:20px;letter-spacing:2px;">${"★".repeat(stars)}</span>`;
  return send({
    kind: "review_alert",
    to: ashleysInbox(),
    replyTo: email ? { email, name } : undefined,
    subject: `New ${rating}-star review from ${name} — awaiting approval`,
    preview: `New ${rating}-star review from ${name}`,
    label: "New client review",
    title: "You’ve got a new review",
    intro: "A client left a review and gave the okay to feature it on your website.",
    facts: [
      { label: "Name", text: name },
      {
        label: "Rating",
        text: `${"★".repeat(rating)}${"☆".repeat(unlit)} (${rating}/${MOST_STARS})`,
        html: `${row(rating, COLORS.amber)}${row(unlit, COLORS.border)} <span style="font-size:13px;color:${COLORS.emailStone};font-weight:700;">${rating}/${MOST_STARS}</span>`,
      },
      { label: "Email", text: email || NOTHING, html: email ? mailLink(email) : undefined },
      { label: "Trained for", text: duration || NOTHING },
      { label: "OK to feature publicly", text: "Yes — may be featured on the website", html: `<span style="color:${COLORS.emailYes};">Yes — may be featured on the website</span>` },
    ],
    quote: { label: "Their review", text: message },
    answer: email ? { email, name } : undefined,
    foot: `Sent from the review form at ${WEBSITE}.`,
  });
}

export type Purchase = { planName: string; amountCents: number; name: string | null; email: string; goals: string | null };

export async function sendPurchase({ planName, amountCents, name, email, goals }: Purchase): Promise<void> {
  const amount = formatCents(amountCents);
  const inbox = ashleysInbox();
  await Promise.all([
    send({
      kind: "purchase_alert",
      to: inbox,
      replyTo: email ? { email, name: name ?? email } : undefined,
      subject: `New plan purchase: ${planName} — ${amount}`,
      preview: `${planName} — ${amount} from ${name ?? email}`,
      label: "New plan purchase",
      title: "You’ve got a new client",
      intro: "Someone just bought a plan. Reach out to get them set up in ABC Trainerize:",
      facts: [
        { label: "Plan", text: planName },
        { label: "Amount paid", text: amount },
        { label: "Customer", text: name ?? NOTHING },
        { label: "Email", text: email || NOTHING, html: email ? mailLink(email) : undefined },
        { label: "Their goals", text: goals ?? NOTHING },
      ],
      foot: `Sent from the plans checkout at ${WEBSITE}.`,
    }),
    email &&
      send({
        kind: "purchase_confirmation",
        to: email,
        replyTo: inbox ? { email: inbox, name: site.trainer } : undefined,
        subject: `Thanks for your purchase — ${planName}`,
        preview: `Thanks for buying ${planName}`,
        label: "Purchase confirmed",
        title: "You’re in — thank you!",
        intro: "Thanks for your purchase. Ashley will reach out personally to get your ABC Trainerize plan set up around your goals.",
        facts: [
          { label: "Your plan", text: planName },
          { label: "Amount", text: amount },
        ],
        foot: `Questions? Just reply to this email. — ${site.name}`,
      }),
  ]);
}
