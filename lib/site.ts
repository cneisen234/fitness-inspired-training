// Every fact about the business, from the call with Ashley and her logo. No numbers or claims that can't be backed up.

import type { SiteNavLink } from "@/lib/pilot-light";

export const site = {
  name: "Fitness Inspired Training",
  siteUrl: "https://www.fitnessinspiredpersonaltraining.com",
  // Ashley is in Buffalo, Wyoming.
  timeZone: "America/Denver",
  trainer: "Ashley",
  // As printed on both certificates.
  trainerFullName: "Ashley Wojciechowski",
  // "EST. 2018" on her logo, and "over the last eight years" in the call.
  established: 2018,
  yearsExperience: 8,

  // From her logo.
  tagline: "You do not find will power, you create it.",
  intro:
    "Personalized strength and fitness coaching — in person or online — built around your goals, your schedule, and how your body actually moves.",
  blurb:
    "I'm Ashley, and I've spent the better part of a decade helping people get stronger, move better, and finally reach the goals they couldn't crack on their own. No cookie-cutter programs — every plan is built around you, whether we're training together in person or dialing it in from wherever life takes you.",
} as const;

// From the call: in person for anyone, online through ABC Trainerize for experienced clients and travelers, or both.
export type Service = {
  /** How it's called when someone asks about it, in the contact form and its emails. */
  interest: string;
  name: string;
  tagline: string;
  description: string;
  points: string[];
  accent: "sky" | "coral" | "amber";
};

export const services: Service[] = [
  {
    interest: "In-person training",
    name: "In-Person Training",
    tagline: "Hands-on coaching, start to finish",
    description:
      "One-on-one sessions where we build your foundation together — form, technique, and a plan that meets you exactly where you are. Ideal if you're newer to lifting or want eyes on every rep.",
    points: [
      "Personalized, progressive programming",
      "Real-time form and technique coaching",
      "Great for building a strong foundation",
    ],
    accent: "coral",
  },
  {
    interest: "Online training",
    name: "Online Training",
    tagline: "Your program, wherever you are",
    description:
      "Custom workouts delivered through the ABC Trainerize app — a calendar of sessions with video demos, sets, reps, and notes I write just for you. Built for experienced clients who know their form and travel or train on their own schedule.",
    points: [
      "Custom programs in the ABC Trainerize app",
      "Video demos, sets, reps + coaching notes",
      "Perfect for travel and busy schedules",
    ],
    accent: "sky",
  },
  {
    interest: "Hybrid coaching",
    name: "Hybrid Coaching",
    tagline: "The best of both",
    description:
      "Mix in-person sessions with online programming — for example, train together some days and follow your ABC Trainerize plan the rest. We shape the blend around your week and your goals.",
    points: [
      "Combine in-person + online sessions",
      "Flexible week-to-week structure",
      "Stay accountable between sessions",
    ],
    accent: "amber",
  },
];

/** For someone who can't choose yet. */
export const notSure: Service = {
  interest: "Not sure yet",
  name: "Not sure yet",
  tagline: "That’s okay",
  description: "I’ll follow up to learn more and recommend the right way to get started.",
  points: [],
  accent: "sky",
};

/** What her coaching is built on. Each is a plate on the home page's bar, in its own color. */
export type Value = { key: "you" | "experience" | "form" | "together"; title: string; body: string; accent: "sky" | "coral" | "amber" | "deep" };

export const values: Value[] = [
  {
    key: "you",
    title: "Built Around You",
    body: "No two people get the same plan. Your program is shaped by your goals, your experience, and how your body actually moves.",
    accent: "sky",
  },
  {
    key: "experience",
    title: "Real Experience",
    body: "Eight years of coaching real people through real progress — beginners finding their footing to seasoned lifters chasing new goals.",
    accent: "coral",
  },
  {
    key: "form",
    title: "Form First",
    body: "Strength that lasts starts with moving well. We dial in technique so every rep counts and you train without breaking down.",
    accent: "amber",
  },
  {
    key: "together",
    title: "In It With You",
    body: "Coaching is a relationship. Whether we're in the gym or you're logging sessions from the road, I'm invested in your goals.",
    accent: "deep",
  },
];

// Every value is printed on the certificate itself.
export type Certification = {
  key: string;
  title: string; // the credential, short label
  issuer: string; // awarding body, spelled out
  issuerShort: string; // acronym as it appears on the cert
  issued: string; // "Conferred On" date, display form
  certNo: string; // "Certification No." printed on the cert
  validThrough: string; // renewal / expiration date, display form
  image: string; // webp scan of the certificate in /public/photos
  alt: string;
  accent: "sky" | "coral";
  icon: "medal" | "heart";
};

export const certifications: Certification[] = [
  {
    key: "ncsf-cpt",
    title: "Certified Personal Trainer",
    issuer: "National Council on Strength & Fitness",
    issuerShort: "NCSF",
    issued: "May 2022", // cert: "Conferred On May 24, 2022"
    certNo: "2736670", // cert: "Certification No. 2736670"
    validThrough: "May 2028", // cert: "Renewal Date 05/31/2028"
    image: "/photos/cert-personal-training.webp",
    alt: "NCSF Certified Personal Trainer certificate awarded to Ashley Wojciechowski",
    accent: "sky",
    icon: "medal",
  },
  {
    key: "ncsf-cpr-aed",
    title: "CPR & AED Certified",
    issuer: "National Council on Strength & Fitness",
    issuerShort: "NCSF",
    issued: "November 2026", // cert: "Conferred On November 02, 2026"
    certNo: "5206488", // cert: "Certification No. 5206488"
    validThrough: "November 2028", // cert: "Expiration Date 11/02/2028"
    image: "/photos/cert-cpr-aed.webp",
    alt: "NCSF CPR and AED Training certificate of completion awarded to Ashley Wojciechowski",
    accent: "coral",
    icon: "heart",
  },
];

// `addon`: the Pilot Light add-on behind the page. While it's off, the link isn't shown.
export const navLinks: SiteNavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/plans", label: "Plans", addon: "ecommerce" },
  { href: "/blog", label: "Blog", addon: "cms" },
  { href: "/reviews", label: "Reviews", addon: "reviews" },
  { href: "/contact", label: "Contact" },
];
