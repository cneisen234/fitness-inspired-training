import type { ReactNode } from "react";
import { Heartbeat } from "./Heartbeat";
import { Emblem } from "./Logo";
import Title, { Eyebrow } from "./Title";

const GROUNDS = { cream: "ground-cream", paper: "ground-paper", sky: "ground-sky" };

/** One band across the page. Her heartbeat runs along its top, where it meets the one above. */
export function Section({ ground = "cream", children }: { ground?: keyof typeof GROUNDS; children: ReactNode }) {
  return (
    <section className={`section ${GROUNDS[ground]}`}>
      <Heartbeat />
      <div className="container mx-auto px-4">{children}</div>
    </section>
  );
}

/** The top of a page: its title. */
export function PageHead({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children: ReactNode }) {
  return (
    <section className="dot-grid relative overflow-hidden">
      <div className="container mx-auto px-4 pt-16 pb-20 text-center md:pt-24 md:pb-24">
        <div className="fade-up d-1">
          <Eyebrow color="coral">{eyebrow}</Eyebrow>
        </div>
        <div className="fade-up d-2 mt-4">
          <Title as="h1" look="page">
            {title}
          </Title>
        </div>
        <p className="fade-up d-3 mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate md:text-xl">{children}</p>
      </div>
    </section>
  );
}

/** What stands over a section: its label and its title. `children`: what's said under them. `left`: beside a photo. */
export function SectionHead({ eyebrow, color, title, look = "section", left = false, children }: { eyebrow: string; color?: "coral" | "sky"; title?: string; look?: "section" | "part"; left?: boolean; children?: ReactNode }) {
  return (
    <div className={left ? "" : "mx-auto max-w-2xl text-center"}>
      <Eyebrow color={color}>{eyebrow}</Eyebrow>
      {title && (
        <div className="mt-3">
          <Title as="h2" look={look}>
            {title}
          </Title>
        </div>
      )}
      {children}
    </div>
  );
}

const BANDS = { start: { room: "py-20", emblem: 96, words: "mt-4" }, post: { room: "py-16 md:py-20", emblem: 0, words: "mt-4" }, close: { room: "py-16", emblem: 92, words: "mt-5" } };

/** The dark band a page ends with. `look`: with a title, under a blog post, or with only a last word. */
export function EndBand({ look, title, buttons, children }: { look: keyof typeof BANDS; title?: string; buttons?: ReactNode; children: ReactNode }) {
  const { room, emblem, words } = BANDS[look];
  return (
    <section className="lanes-dark ground-deep relative bg-sky-deep">
      <Heartbeat />
      <div className={`container mx-auto px-4 text-center ${room}`}>
        {emblem > 0 && <Emblem width={emblem} color="var(--paper)" />}
        {title && (
          <div className={emblem ? "mt-6" : ""}>
            <Title as="h2" look={look === "post" ? "part" : "section"} light>
              {title}
            </Title>
          </div>
        )}
        <p className={`mx-auto max-w-xl text-lg text-bone ${words}`}>{children}</p>
        {buttons && <div className="mt-8">{buttons}</div>}
      </div>
    </section>
  );
}
