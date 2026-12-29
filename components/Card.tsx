import Link from "next/link";
import type { ComponentProps } from "react";

const LOOKS = { panel: "panel", spine: "panel panel-spine", hard: "card-hard" };
const ACCENTS = { sky: "accent-sky", coral: "accent-coral", amber: "accent-amber", deep: "accent-deep" };
export type Accent = keyof typeof ACCENTS;

const IN_TURN = ["sky", "coral", "amber", "deep"] as const;
/** For cards in a row. `of`: how many colors take turns. */
export const accentAt = (i: number, of = 3): Accent => IN_TURN[i % of];

type Look = { look: keyof typeof LOOKS; accent: Accent };

/** Something in its own frame. `spine`: with a colored edge. `hard`: with a hard colored shadow. `className`: how what's in it is arranged, and its room. */
export function Card({ look, accent, className = "", ...rest }: Look & (({ as?: "div" | "article" | "figure" } & ComponentProps<"div">) | ({ href: string } & Omit<ComponentProps<typeof Link>, "href">))) {
  const looks = `${LOOKS[look]} ${ACCENTS[accent]} ${className}`;
  if ("href" in rest) return <Link {...rest} className={looks} />;
  const { as: Tag = "div", ...given } = rest;
  return <Tag {...given} className={looks} />;
}

/** Something to know, right where it matters. */
export function Note(props: Omit<ComponentProps<"p">, "className">) {
  return <p {...props} className="rounded-xl bg-coral-soft px-4 py-3 text-sm font-semibold text-coral-ink" />;
}

const CHIPS = { sky: "bg-sky-soft text-sky-deep", coral: "bg-coral-soft text-coral-ink", amber: "bg-amber-soft text-amber-ink" };

/** A small label. `dot`: a round mark before it. */
export function Chip({ accent, dot = false, children }: { accent: keyof typeof CHIPS; dot?: boolean; children: React.ReactNode }) {
  return (
    <span className={`chip ${CHIPS[accent]}`}>
      {dot && <span className="size-2 rounded-full bg-current" />}
      {children}
    </span>
  );
}
