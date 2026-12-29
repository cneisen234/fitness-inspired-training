import { Button, ButtonRow, TextLink } from "@/components/Button";
import { accentAt, Card, Chip } from "@/components/Card";
import Icon, { IconTile } from "@/components/Icon";
import { Emblem } from "@/components/Logo";
import { EndBand, Section, SectionHead } from "@/components/Page";
import PhotoFrame from "@/components/PhotoFrame";
import { PulseLine } from "@/components/PulseLine";
import ReviewList from "@/components/ReviewList";
import Title, { BigNumber, Lit } from "@/components/Title";
import { isOn } from "@/lib/features";
import { getApprovedReviews } from "@/lib/reviews";
import { type Service, services, site, stats, values } from "@/lib/site";

export const dynamic = "force-dynamic";

const TAGLINES: Record<Service["accent"], string> = { sky: "text-sky-deep", coral: "text-coral-ink", amber: "text-amber-ink" };
const STATS_FROM_S = 0.5;
const STAT_AFTER_STAT_S = 0.08;

export default async function Home() {
  const [reviews, hasReviews] = await Promise.all([getApprovedReviews(3), isOn("reviews")]);
  return (
    <>
      <section className="dot-grid relative overflow-hidden">
        <div className="pointer-events-none absolute top-[14%] -right-22.5 opacity-7">
          <Emblem width={520} color="var(--sky)" />
        </div>
        <div className="relative container mx-auto px-4 pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="mx-auto max-w-3xl text-center">
            <div className="fade-up d-1">
              <Chip accent="coral" dot>
                Est. {site.established} · {site.yearsExperience}+ years coaching
              </Chip>
            </div>
            <div className="fade-up d-2 mt-6">
              <Title as="h1" look="home">
                Get stronger.
                <br />
                <Lit color="sky">Move better.</Lit> <Lit color="coral">Feel it.</Lit>
              </Title>
            </div>
            <p className="fade-up d-3 mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate md:text-xl">{site.intro}</p>
            <div className="fade-up d-4 mt-9">
              <ButtonRow>
                <Button kind="big" href="/contact">
                  Start Training
                </Button>
                <Button look="outline" kind="big" href="/about">
                  Meet Ashley
                </Button>
              </ButtonRow>
            </div>
          </div>
          <div className="fade-up d-5 mx-auto mt-14 max-w-4xl">
            <PulseLine color="var(--coral)" height={54} draw />
          </div>
          <p className="fade-up d-5 mt-6 text-center text-lg font-bold text-sky-deep italic md:text-xl">&ldquo;{site.tagline}&rdquo;</p>
          <div className="mx-auto mt-8 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map((s, i) => (
              <Card key={s.label} look="spine" accent={accentAt(i)} className="fade-up flex flex-col px-6 py-5 text-center" style={{ animationDelay: `${STATS_FROM_S + i * STAT_AFTER_STAT_S}s` }}>
                <BigNumber look="stat" className="text-sky-deep">
                  {s.value}
                </BigNumber>
                <span className="mt-1 text-sm font-semibold text-stone">{s.label}</span>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Section ground="paper">
        <SectionHead eyebrow="How we'll work together" title="Coaching that fits your life">
          <p className="mt-6 text-lg text-slate">Train with me in person, follow a custom program from anywhere, or mix the two. Every option is built around you.</p>
        </SectionHead>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <Card key={service.key} look="panel" accent={service.accent} className="flex flex-col p-7">
              <div className="mt-5">
                <Title as="h3" look="card">
                  {service.name}
                </Title>
              </div>
              <p className={`mt-1 text-sm font-bold ${TAGLINES[service.accent]}`}>{service.tagline}</p>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-slate">{service.description}</p>
              <ul className="mt-5 space-y-2.5">
                {service.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm">
                    <span className="mt-0.5 text-coral">
                      <Icon name="check" size={18} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <TextLink look="more" href="/contact">
                  Ask about this <span aria-hidden="true">→</span>
                </TextLink>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <PhotoFrame src="/Ashley.webp" alt="Ashley, personal trainer and owner of Fitness Inspired Training" shape="portrait" sizes="(max-width: 768px) 100vw, 50vw">
              <Chip accent="amber">
                <Icon name="star" size={14} /> {site.yearsExperience}+ years coaching
              </Chip>
            </PhotoFrame>
          </div>
          <div className="order-1 md:order-2">
            <SectionHead left eyebrow="Meet your coach" color="coral" title="Hi, I'm Ashley." />
            <p className="mt-6 text-lg leading-relaxed text-slate">{site.blurb}</p>
            <div className="mt-8">
              <Button look="blue" href="/about">
                My approach
              </Button>
            </div>
          </div>
        </div>
      </Section>

      <Section ground="paper">
        <SectionHead eyebrow="What my coaching is built on" />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, i) => (
            <Card key={value.title} look="hard" accent={accentAt(i, 4)} className="p-6">
              <IconTile name={value.icon} />
              <div className="mt-4">
                <Title as="h3" look="small">
                  {value.title}
                </Title>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate">{value.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      {hasReviews && (
        <Section>
          <SectionHead eyebrow="In their words" title="Real people, real progress" />
          {reviews.length > 0 && (
            <div className="mt-12">
              <ReviewList reviews={reviews} />
            </div>
          )}
          <div className="mt-10 text-center">
            <p className="text-lg font-bold">Trained with Ashley?</p>
            <p className="mt-1 mb-5 text-sm text-slate">Share your experience — it helps others take the first step.</p>
            <Button href="/reviews">Leave a review</Button>
          </div>
        </Section>
      )}

      <EndBand
        look="start"
        title="Ready to start?"
        buttons={
          <ButtonRow>
            <Button look="light" kind="big" href="/contact">
              Start Training
            </Button>
            <Button look="outlineLight" kind="big" href="/about">
              Learn more
            </Button>
          </ButtonRow>
        }
      >
        Tell me a little about your goals and how you&apos;d like to train. Let&apos;s build a plan that&apos;s actually yours.
      </EndBand>
    </>
  );
}
