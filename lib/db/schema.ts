// Posts, reviews, plans and purchases. Pilot Light reads and writes these tables too, so a name nothing here uses may
// be used there.

import { sql } from "drizzle-orm";
import {
  pgTable,
  pgEnum,
  uuid,
  text,
  integer,
  boolean,
  jsonb,
  timestamp,
  index,
  uniqueIndex,
  check,
} from "drizzle-orm/pg-core";


export const postStatus = pgEnum("post_status", ["draft", "published"]);
export const reviewStatus = pgEnum("review_status", ["pending", "approved"]);
/** pending: saved, its card not charged yet. */
export const purchaseStatus = pgEnum("purchase_status", ["pending", "paid", "refunded"]);


export const posts = pgTable(
  "posts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    // The end of the post's web address.
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    excerpt: text("excerpt"),
    // Cleaned HTML from the editor in Pilot Light.
    contentHtml: text("content_html").notNull().default(""),
    // The key lets Pilot Light delete the file when the picture is replaced.
    coverImageUrl: text("cover_image_url"),
    coverImageKey: text("cover_image_key"),
    status: postStatus("status").notNull().default("draft"),
    // Set the first time it's published: the blog is sorted by it.
    publishedAt: timestamp("published_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("posts_slug_key").on(t.slug),
    index("posts_status_idx").on(t.status),
    index("posts_published_idx").on(t.publishedAt),
  ],
);


export const reviews = pgTable(
  "reviews",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    rating: integer("rating").notNull(), // 1–5, see check below
    body: text("body").notNull(),
    duration: text("duration"),
    // So Ashley can answer. Never shown on the site.
    email: text("email"),
    // pending: waits for Ashley in Pilot Light. approved: on the site.
    status: reviewStatus("status").notNull().default("pending"),
    sort: integer("sort").notNull().default(0),
    submittedAt: timestamp("submitted_at", { withTimezone: true }).notNull().defaultNow(),
    approvedAt: timestamp("approved_at", { withTimezone: true }),
  },
  (t) => [
    index("reviews_status_idx").on(t.status),
    check("reviews_rating_range", sql`${t.rating} >= 1 and ${t.rating} <= 5`),
  ],
);


export const plans = pgTable(
  "plans",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    tagline: text("tagline"),
    description: text("description"),
    features: jsonb("features").$type<string[]>().notNull().default(sql`'[]'::jsonb`),
    priceCents: integer("price_cents").notNull().default(0),
    // Only active plans with a price show on the public /plans page.
    active: boolean("active").notNull().default(true),
    sort: integer("sort").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("plans_active_idx").on(t.active), index("plans_sort_idx").on(t.sort)],
);

// The plan's name and price are kept as they were, so changing or deleting a plan never rewrites a past receipt.

export const purchases = pgTable(
  "purchases",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    stripePaymentIntentId: text("stripe_payment_intent_id").notNull(),
    planId: uuid("plan_id").references(() => plans.id, { onDelete: "set null" }),
    planName: text("plan_name").notNull(),
    amountPaidCents: integer("amount_paid_cents").notNull(),
    customerName: text("customer_name"),
    customerEmail: text("customer_email").notNull(),
    customerNote: text("customer_note"),
    status: purchaseStatus("status").notNull().default("paid"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("purchases_payment_intent_key").on(t.stripePaymentIntentId),
    index("purchases_created_idx").on(t.createdAt),
  ],
);
