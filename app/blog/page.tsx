import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/Button";
import { accentAt, Card } from "@/components/Card";
import { PageHead, Section } from "@/components/Page";
import { PulseLine } from "@/components/PulseLine";
import Title, { Lit } from "@/components/Title";
import { dayLabel } from "@/lib/dates";
import { requireFeature } from "@/lib/features";
import { publishedPosts } from "@/lib/posts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description: `Training tips, coaching notes, and inspiration from ${site.trainer} at ${site.name}.`,
};

export const dynamic = "force-dynamic";

export default async function BlogIndex() {
  await requireFeature("blog");
  const posts = await publishedPosts();

  return (
    <>
      <PageHead
        eyebrow="The Blog"
        title={
          <>
            Notes from the <Lit color="coral">gym floor</Lit>
          </>
        }
      >
        Training tips, honest coaching notes, and a little inspiration to keep you moving — from {site.trainer}.
      </PageHead>

      <Section ground="paper">
        {posts.length === 0 ? (
          <div className="mx-auto max-w-xl text-center">
            <div className="divider-pulse mx-auto mb-8" />
            <Title as="h2" look="form">
              New posts are on the way
            </Title>
            <p className="mt-3 mb-8 text-lg text-slate">
              {site.trainer} is putting together training tips and stories. Check back soon — or reach out if there&apos;s something you&apos;d like to see covered.
            </p>
            <Button href="/contact">Get in touch</Button>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => (
              <Card key={p.id} href={`/blog/${p.slug}`} look="panel" accent={accentAt(i)} className="group flex flex-col overflow-hidden">
                <div className="relative flex aspect-16/10 w-full items-center justify-center overflow-hidden bg-sky-soft">
                  {p.coverImageUrl ? (
                    <Image src={p.coverImageUrl} alt="" fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  ) : (
                    <div className="w-60">
                      <PulseLine color="var(--sky)" height={40} />
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  {p.publishedAt && <p className="mb-2 text-xs font-extrabold tracking-[0.14em] text-stone uppercase">{dayLabel(p.publishedAt)}</p>}
                  <Title as="h2" look="card">
                    {p.title}
                  </Title>
                  {p.excerpt && <p className="mt-3 flex-1 leading-relaxed text-slate">{p.excerpt}</p>}
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-extrabold text-coral-ink">
                    Read post
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </div>
              </Card>
            ))}
          </div>
        )}
      </Section>
    </>
  );
}
