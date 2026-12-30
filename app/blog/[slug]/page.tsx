import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { Button, TextLink } from "@/components/Button";
import { EndBand } from "@/components/Page";
import PhotoFrame from "@/components/PhotoFrame";
import Title from "@/components/Title";
import { dayLabel } from "@/lib/dates";
import { requireFeature } from "@/lib/features";
import { publishedPost } from "@/lib/posts";
import { sanitizePostHtml } from "@/lib/sanitize";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">, parent: ResolvingMetadata): Promise<Metadata> {
  const post = await publishedPost((await params).slug);
  if (!post) return { title: "Post not found" };

  const { title, publishedAt, coverImageUrl } = post;
  const description = post.excerpt ?? `A post from ${site.trainer} at ${site.name}.`;
  return {
    title,
    description,
    openGraph: { title, description, type: "article", publishedTime: publishedAt?.toISOString(), images: coverImageUrl ? [{ url: coverImageUrl }] : (await parent).openGraph?.images },
  };
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  await requireFeature("blog");
  const post = await publishedPost((await params).slug);
  if (!post) notFound();

  return (
    <>
      <article>
        <div className="container mx-auto max-w-3xl px-4 pt-12 md:pt-16">
          <TextLink look="back" href="/blog">
            <span aria-hidden="true">←</span> All posts
          </TextLink>
          <p className="mt-8 mb-3 text-xs font-extrabold tracking-[0.16em] text-coral-ink uppercase">{post.publishedAt && dayLabel(post.publishedAt)}</p>
          <Title as="h1" look="section">
            {post.title}
          </Title>
          {post.excerpt && <p className="mt-5 text-lg leading-relaxed text-slate md:text-xl">{post.excerpt}</p>}
          <div className="divider-pulse mt-8" />
        </div>

        {post.coverImageUrl && (
          <div className="container mx-auto mt-10 max-w-4xl px-4">
            <PhotoFrame src={post.coverImageUrl} alt="" shape="wide" sizes="(max-width: 1024px) 100vw, 896px" />
          </div>
        )}

        <div className="container mx-auto max-w-3xl px-4 py-12 md:py-16">
          <div className="post-content" dangerouslySetInnerHTML={{ __html: sanitizePostHtml(post.contentHtml) }} />
        </div>
      </article>

      <EndBand
        look="post"
        title="Ready to train with intention?"
        buttons={
          <Button look="light" kind="big" href="/contact">
            Start Training
          </Button>
        }
      >
        Tell {site.trainer} about your goals and find the right way to train — in person or online.
      </EndBand>
    </>
  );
}
