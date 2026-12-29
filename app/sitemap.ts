// Every public page that's on, and each published post. Read fresh, so a new post is in it right away.

import type { MetadataRoute } from "next";
import { isOn } from "@/lib/features";
import { getSiteNav } from "@/lib/pilot-light";
import { publishedPosts } from "@/lib/posts";
import { navLinks, site } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ links }, posts] = await Promise.all([getSiteNav(navLinks), isOn("blog").then((on) => (on ? publishedPosts() : []))]);
  return [
    ...links.map(({ href }) => ({ url: `${site.siteUrl}${href === "/" ? "" : href}` })),
    ...posts.map((p) => ({ url: `${site.siteUrl}/blog/${p.slug}`, lastModified: p.updatedAt })),
  ];
}
