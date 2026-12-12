// ---------------------------------------------------------------------------
// Fitness Inspired Training — single source of truth.
//
// Every business fact the site renders lives here — transcribed from the
// discovery call with Ashley (the owner/trainer) and her logo.
//
// Honesty rule: we do NOT publish numbers or claims we can't back up. Ashley
// gave us her years of experience and how she actually trains people; that's
// what we lean on. Real client reviews land in `testimonials` as they come in.
// ---------------------------------------------------------------------------

export const site = {
  name: "Fitness Inspired Training",
  // Her live address (linked from Kindling Digital's portfolio). The sitemap, robots file and share links use it.
  siteUrl: "https://www.fitnessinspiredpersonaltraining.com",
  // "Personal Training" descriptor from her logo lockup.
  descriptor: "Personal Training",
  // The trainer, in her own framing from the call.
  trainer: "Ashley",
  // From her logo: EST. 2018 (2018 → 2026 = 8 years, matching "over the last eight years").
  established: 2018,
  yearsExperience: 8,

  // Her actual motto — straight off her logo. This is the brand voice.
  tagline: "You do not find will power, you create it.",
  // One-sentence positioning for hero + meta description.
  intro:
    "Personalized strength and fitness coaching — in person or online — built around your goals, your schedule, and how your body actually moves.",
  // A warmer paragraph for the homepage welcome + about teaser.
  blurb:
    "I'm Ashley, and I've spent the better part of a decade helping people get stronger, move better, and finally reach the goals they couldn't crack on their own. No cookie-cutter programs — every plan is built around you, whether we're training together in person or dialing it in from wherever life takes you.",
} as const;

// ---- How Ashley trains ------------------------------------------------------
// Straight from the call: in-person for anyone (especially newer lifters), online
// for experienced clients / travelers via ABC Trainerize, and a hybrid mix of both.
export type Service = {
  key: string;
  name: string;
  tagline: string;
  description: string;
  points: string[];
  accent: "sky" | "coral" | "amber";
  icon: "dumbbell" | "device" | "blend";
  featured?: boolean;
};

export const services: Service[] = [
  {
    key: "in-person",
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
    icon: "dumbbell",
    featured: true,
  },
  {
    key: "online",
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
    icon: "device",
  },
  {
    key: "hybrid",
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
    icon: "blend",
  },
];

// ---- What Ashley's coaching is built on ------------------------------------
export const values: { title: string; body: string; icon: 'target' | 'medal' | 'check' | 'heart' }[] = [
  {
    title: "Built Around You",
    body: "No two people get the same plan. Your program is shaped by your goals, your experience, and how your body actually moves.",
    icon: "target",
  },
  {
    title: "Real Experience",
    body: "Eight years of coaching real people through real progress — beginners finding their footing to seasoned lifters chasing new goals.",
    icon: "medal",
  },
  {
    title: "Form First",
    body: "Strength that lasts starts with moving well. We dial in technique so every rep counts and you train without breaking down.",
    icon: "check",
  },
  {
    title: "In It With You",
    body: "Coaching is a relationship. Whether we're in the gym or you're logging sessions from the road, I'm invested in your goals.",
    icon: "heart",
  },
];

// ---- Credentials ------------------------------------------------------------
// Transcribed directly off Ashley's two NCSF certificates (the scanned PDFs she
// sent, stored as webp in /public/photos). Every value below is printed on the
// certificate itself — nothing here is inferred or rounded up beyond the
// display month shown next to each exact date in the source comment.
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

// ---- Quick proof points for the hero band ----------------------------------
// Only claims we can stand behind — no invented client counts.
export const stats: { value: string; label: string }[] = [
  { value: "8+", label: "Years coaching" },
  { value: "1:1", label: "Every program personal" },
  { value: "2", label: "Ways to train — in person or online" },
];

// ---- Testimonials -----------------------------------------------------------
// Client reviews now live in Postgres: submitted through the reviews page, moderated
// in the admin, and rendered from `lib/reviews.ts` (getApprovedReviews). The homepage
// and /reviews page read approved reviews live; nothing is hard-coded here.

// Convenience for links used across nav + footer.
export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/plans", label: "Plans" },
  { href: "/blog", label: "Blog" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
] as const;
