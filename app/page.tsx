import { Button, ButtonRow, TextLink } from "@/components/Button";
import { Card } from "@/components/Card";
import { Gym } from "@/components/Gym";
import { Hero } from "@/components/Hero";
import Icon from "@/components/Icon";
import { EndBand, Section, SectionHead } from "@/components/Page";
import { NotebookPage } from "@/components/NotebookPage";
import ReviewList from "@/components/ReviewList";
import Title from "@/components/Title";
import { isOn } from "@/lib/features";
import { getApprovedReviews } from "@/lib/reviews";
import { type Service, services, site } from "@/lib/site";

export const dynamic = "force-dynamic";

const TAGLINES: Record<Service["accent"], string> = { sky: "text-sky-deep", coral: "text-coral-ink", amber: "text-amber-ink" };

export default async function Home() {
  const [reviews, hasReviews] = await Promise.all([getApprovedReviews(3), isOn("reviews")]);
  return (
    <>
      <Hero />

      <Section ground="paper">
        <SectionHead eyebrow="How we'll work together" title="Coaching that fits your life">
          <p className="mt-6 text-lg text-slate">Train with me in person, follow a custom program from anywhere, or mix the two. Every option is built around you.</p>
        </SectionHead>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <Card key={service.interest} look="panel" accent={service.accent} className="flex flex-col p-7">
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
        <Gym />
      </Section>

      <Section ground="paper">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <NotebookPage />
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
