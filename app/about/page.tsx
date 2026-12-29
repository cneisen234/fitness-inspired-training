import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { accentAt, Card, Chip } from "@/components/Card";
import { CertificateCard } from "@/components/CertificateCard";
import { IconTile } from "@/components/Icon";
import { EndBand, PageHead, Section, SectionHead } from "@/components/Page";
import PhotoFrame from "@/components/PhotoFrame";
import Title, { BigNumber, Eyebrow, Lit } from "@/components/Title";
import { certifications, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `Meet ${site.trainer}, the coach behind ${site.name} — ${site.yearsExperience}+ years helping people get stronger, in person and online.`,
};

const approach = [
  {
    title: "We start with you",
    body: "Your goals, your history, your schedule, any nagging injuries — everything that shapes a plan that actually fits your life.",
  },
  {
    title: "We build the plan",
    body: "A personalized, progressive program — in person, through the ABC Trainerize app, or a blend of both — that meets you at your level.",
  },
  {
    title: "We keep you moving",
    body: "We track progress, dial in form, and adjust as you get stronger, so you keep reaching goals instead of plateauing.",
  },
];

const STEP_COLORS = ["text-sky-number", "text-coral-number", "text-amber-number"];

export default function About() {
  return (
    <>
      <PageHead
        eyebrow="About"
        title={
          <>
            Coaching with <Lit color="sky">heart</Lit> and <Lit color="coral">experience</Lit>
          </>
        }
      >
        {site.intro}
      </PageHead>

      <Section ground="paper">
        <div className="grid items-center gap-12 md:grid-cols-5">
          <div className="mx-auto w-full max-w-95 md:col-span-2">
            <PhotoFrame src="/Ashley.webp" alt="Ashley, personal trainer and owner of Fitness Inspired Training" shape="portrait" sizes="(max-width: 768px) 100vw, 380px" />
          </div>
          <div className="md:col-span-3">
            <SectionHead left eyebrow="My story" title="Nearly a decade in the gym with people like you" look="part" />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate">
              <p>{site.blurb}</p>
              <p>
                Over the last {site.yearsExperience} years I&apos;ve coached beginners taking their very first steps and seasoned lifters chasing goals they couldn&apos;t reach on their own. The common thread isn&apos;t a magic
                program — it&apos;s a plan built around the person, and a coach who actually shows up for it.
              </p>
              <p>Whether you&apos;re looking to get strong, move without pain, shake up a stale routine, or finally stay consistent, I&apos;d love to help you get there.</p>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="Credentials" color="coral" title="Nationally certified">
          <p className="mt-6 text-lg leading-relaxed text-slate">Current certifications through the National Council on Strength &amp; Fitness. Click either one to see the certificate.</p>
        </SectionHead>
        <div className="mx-auto mt-14 grid max-w-4xl gap-7 md:grid-cols-2">
          {certifications.map((cert) => (
            <CertificateCard key={cert.key} cert={cert} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="How it works" title="Simple, personal, built to last" />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {approach.map((step, i) => (
            <Card key={step.title} look="spine" accent={accentAt(i)} className="p-7">
              <BigNumber look="step" className={STEP_COLORS[i]}>
                0{i + 1}
              </BigNumber>
              <div className="mt-3">
                <Title as="h3" look="card">
                  {step.title}
                </Title>
              </div>
              <p className="mt-2 leading-relaxed text-slate">{step.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section ground="paper">
        <Card look="hard" accent="sky" className="mx-auto max-w-4xl p-8 md:p-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <IconTile name="device" size="big" />
            <div>
              <Eyebrow>What online training means</Eyebrow>
              <div className="mt-2">
                <Title as="h2" look="explainer">
                  Your program, delivered through ABC Trainerize
                </Title>
              </div>
            </div>
          </div>
          <div className="mt-8 grid gap-6 text-lg leading-relaxed text-slate md:grid-cols-2">
            <p>
              For clients who already know their way around the gym, I write custom programs inside the ABC Trainerize app. You get a calendar of workouts you can open any day — each session laid out with video demos, your sets
              and reps, and notes written just for you.
            </p>
            <p>
              It&apos;s ideal if you travel, train on an unpredictable schedule, or just want fresh programming to break a plateau. Everything is tailored to you and adjusted as you progress — same personal coaching, from
              wherever you are.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-2.5">
            <Chip accent="sky">Custom workouts</Chip>
            <Chip accent="coral">Video demos</Chip>
            <Chip accent="amber">Sets &amp; reps</Chip>
            <Chip accent="sky">Coaching notes</Chip>
            <Chip accent="coral">Train anywhere</Chip>
          </div>
        </Card>
      </Section>

      <EndBand
        look="start"
        title="Let's build your plan"
        buttons={
          <Button look="light" kind="big" href="/contact">
            Start Training
          </Button>
        }
      >
        Reach out and tell me about your goals. I&apos;ll help you figure out the right way to train.
      </EndBand>
    </>
  );
}
