import type { ComponentProps, ReactNode } from "react";

const LOOKS = {
  home: "text-[2.6rem] sm:text-6xl md:text-7xl",
  page: "text-4xl md:text-6xl",
  section: "text-3xl md:text-5xl",
  part: "text-3xl md:text-4xl",
  lost: "text-3xl md:text-4xl",
  explainer: "text-2xl md:text-4xl",
  form: "text-2xl md:text-3xl",
  card: "text-2xl",
  certificate: "text-xl md:text-2xl",
  small: "text-xl",
  column: "text-xs text-sky uppercase",
};

/** Every title on the site. `light`: on a dark band. With a `tabIndex` the cursor can be put on it. */
export default function Title({ as: Tag, look, light = false, ...rest }: { as: "h1" | "h2" | "h3"; look: keyof typeof LOOKS; light?: boolean } & Omit<ComponentProps<"h1">, "className">) {
  return <Tag {...rest} className={`leading-heading ${LOOKS[look]}${light ? " text-paper" : ""}${rest.tabIndex === undefined ? "" : " outline-none"}`} />;
}

/** The one part of a title that's colored. */
export const Lit = ({ color, children }: { color: "coral" | "sky"; children: ReactNode }) => <span className={color === "coral" ? "text-coral-deep" : "text-sky-deep"}>{children}</span>;

const NUMBERS = { stat: "text-4xl", price: "text-4xl", total: "text-3xl", step: "text-5xl" };

/** A big number, lettered like the name. `className`: its color. */
export const BigNumber = ({ look, className = "", children }: { look: keyof typeof NUMBERS; className?: string; children: ReactNode }) => <span className={`font-heading leading-none font-extrabold tracking-brand ${NUMBERS[look]} ${className}`}>{children}</span>;

/** The small label over a title. */
export const Eyebrow = ({ color = "sky", children }: { color?: "coral" | "sky"; children: ReactNode }) => <p className={`eyebrow ${color === "coral" ? "text-coral-ink" : "text-sky-deep"}`}>{children}</p>;

/** What a form's card opens with. */
export const FormHead = ({ title, look = "form", children }: { title: string; look?: "form" | "card"; children: ReactNode }) => (
  <div className="mb-6">
    <Title as="h2" look={look}>
      {title}
    </Title>
    <p className="mt-2 text-sm text-stone">{children}</p>
  </div>
);
