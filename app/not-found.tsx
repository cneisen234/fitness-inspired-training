import { Button } from "@/components/Button";
import { Chip } from "@/components/Card";
import Message from "@/components/Message";
import { Lit } from "@/components/Title";

export default function NotFound() {
  return (
    <Message
      glow
      above={
        <>
          <Chip accent="coral" dot>
            Page not found
          </Chip>
          <div className="my-5 flex items-center justify-center gap-2 sm:gap-3">
            <Four />
            <PulsePlate />
            <Four />
          </div>
        </>
      }
      title={
        <>
          This page <Lit color="coral">skipped</Lit> leg day.
        </>
      }
      buttons={
        <>
          <Button kind="big" href="/">
            Take me home
          </Button>
          <Button look="outline" kind="big" href="/contact">
            Get in touch
          </Button>
        </>
      }
    >
      <p className="mt-3 text-lg leading-[1.7] text-slate">That link didn&rsquo;t make the cut — but we can get you back to the good stuff.</p>
    </Message>
  );
}

const Four = () => (
  <span aria-hidden="true" className="font-heading text-[clamp(80px,23vw,146px)] leading-none font-extrabold tracking-brand text-sky-deep">
    4
  </span>
);

/** The 0: a weight plate with the heartbeat across it. */
function PulsePlate() {
  return (
    <svg
      viewBox="0 0 104 120"
      aria-hidden="true"
      className="h-auto w-[clamp(66px,19vw,112px)] shrink-0"
    >
      <circle cx="70" cy="14" r="2.6" fill="var(--amber)" opacity="0.85" />
      <circle cx="78" cy="7" r="1.8" fill="var(--coral)" opacity="0.6" />
      <circle cx="52" cy="64" r="42" fill="var(--paper)" stroke="var(--coral)" strokeWidth="11" />
      <circle cx="52" cy="64" r="30" fill="none" stroke="var(--coral-deep)" strokeWidth="2" opacity="0.35" />
      <path
        d="M22 64 H40 L47 44 L57 86 L63 64 H82"
        fill="none"
        stroke="var(--sky-deep)"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle className="beat" cx="82" cy="64" r="4.5" fill="var(--coral)" />
    </svg>
  );
}
