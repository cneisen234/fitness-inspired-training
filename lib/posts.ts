import "server-only";
import { and, desc, eq } from "drizzle-orm";
import { cache } from "react";
import { db } from "@/lib/db";
import { posts } from "@/lib/db/schema";

const isPublished = eq(posts.status, "published");

/** Newest first. */
export const publishedPosts = () =>
  db
    .select({ id: posts.id, slug: posts.slug, title: posts.title, excerpt: posts.excerpt, coverImageUrl: posts.coverImageUrl, publishedAt: posts.publishedAt, updatedAt: posts.updatedAt })
    .from(posts)
    .where(isPublished)
    .orderBy(desc(posts.publishedAt));

/** Kept for one page load: its title and its text both ask for it. */
export const publishedPost = cache(async (slug: string) => {
  const [post] = await db
    .select({ title: posts.title, excerpt: posts.excerpt, contentHtml: posts.contentHtml, coverImageUrl: posts.coverImageUrl, publishedAt: posts.publishedAt })
    .from(posts)
    .where(and(eq(posts.slug, slug), isPublished))
    .limit(1);
  return post;
});
