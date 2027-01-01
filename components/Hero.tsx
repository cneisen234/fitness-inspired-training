import Image from "next/image";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { Button } from "./Button";
import { Emblem } from "./Logo";
import Title from "./Title";

/** Her pen strokes, in the order she makes them. `after` and `takes` in seconds. */
const MARKS = {
  under: {
    place: "pen-under",
    box: "0 0 300 18",
    strokes: [
      { line: "M4 10.5Q80 3.5 160 7.5T296 5", after: 0.5, takes: 0.45 },
      { line: "M262 12Q150 9 40 15", after: 1, takes: 0.35 },
    ],
  },
  around: { place: "pen-around", box: "0 0 300 120", strokes: [{ line: "M210 10C90-4 8 22 8 62s90 54 170 48 116-34 112-62S220 4 120 14", after: 1.6, takes: 0.9 }] },
};

/** A word she's marked with her pen. */
const Marked = ({ how, children }: { how: keyof typeof MARKS; children: ReactNode }) => (
  <span className={`pen-mark ${MARKS[how].place}`}>
    {children}
    <svg viewBox={MARKS[how].box} preserveAspectRatio="none" aria-hidden="true">
      {MARKS[how].strokes.map((s) => (
        <path key={s.line} d={s.line} pathLength={1} style={{ animationDelay: `${s.after}s`, animationDuration: `${s.takes}s` }} />
      ))}
    </svg>
  </span>
);

const NOTES = [
  { words: `${site.yearsExperience}+ years coaching`, place: "top-15 -left-1.5 w-[5.6em] -rotate-5 lg:-left-2.5", after: "2.5s" },
  { words: "nationally certified", place: "-bottom-1 right-2 rotate-2 sm:top-52 sm:-right-1 sm:bottom-auto sm:w-[5em] sm:rotate-4 lg:-right-3.5", after: "2.9s" },
  { words: "in person or online", place: "bottom-30 -left-1.5 w-[4.6em] -rotate-3 lg:-left-3.5", after: "3.3s" },
];

/** The top of Home: Ashley herself, her notes around her photo, and her dumbbell behind it. */
export function Hero() {
  return (
    <section className="hero ground-sky relative overflow-hidden">
      <div className="container mx-auto grid items-center gap-8 px-4 pt-10 pb-20 lg:grid-cols-2 lg:pt-14 lg:pb-24">
        <div>
          <Title as="h1" look="home">
            Get <Marked how="under">stronger.</Marked>
            <br />
            Move better.
            <br />
            <Marked how="around">Feel it.</Marked>
          </Title>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-charcoal">{site.intro}</p>
          <div className="mt-7 flex flex-col gap-3.5 sm:flex-row">
            <Button kind="big" href="/contact">
              Start Training
            </Button>
            <Button look="outline" kind="big" href="/about">
              Meet {site.trainer}
            </Button>
          </div>
        </div>
        <div className="relative pt-4 pb-12 sm:pb-8">
          <div className="hero-emblem">
            <Emblem width={860} color="var(--sky-deep)" />
          </div>
          <figure className="print">
            <div className="relative aspect-8/9">
              <Image src="/Ashley.webp" alt="Ashley, personal trainer and owner of Fitness Inspired Training" fill sizes="(max-width: 640px) 60vw, 370px" className="object-cover object-[50%_30%]" loading="eager" fetchPriority="high" />
            </div>
            <figcaption className="print-name">Hi, I&rsquo;m {site.trainer}.</figcaption>
          </figure>
          {NOTES.map((n) => (
            <p key={n.words} className={`pen-note ${n.place}`} style={{ "--after": n.after }}>
              {n.words}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
