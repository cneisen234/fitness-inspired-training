// Every public page, and each published blog post. The admin, checkout and its
// result pages are left out. Read fresh, so a new post shows up right away.

import type { MetadataRoute } from "next";
import { desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { posts } from "@/lib/db/schema";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

const pages = ["/", "/about", "/plans", "/blog", "/reviews", "/contact"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const published = await db
    .select({ slug: posts.slug, updatedAt: posts.updatedAt })
    .from(posts)
    .where(eq(posts.status, "published"))
    .orderBy(desc(posts.publishedAt));
  return [
    ...pages.map((path) => ({ url: `${site.siteUrl}${path === "/" ? "" : path}` })),
    ...published.map((p) => ({ url: `${site.siteUrl}/blog/${p.slug}`, lastModified: p.updatedAt })),
  ];
}
