import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const LOOKS = { coral: "btn-coral", blue: "btn-blue", outline: "btn-outline", light: "btn-light", outlineLight: "btn-outline-light" };
const KINDS = { normal: "", big: " btn-big", small: " btn-small", compact: " btn-compact", tiny: " btn-tiny" };

type Pressed = Omit<ComponentProps<"button">, "className">;
type Goes = Omit<ComponentProps<typeof Link>, "className" | "href"> & { href: string };

/** Another website, or a file, opens beside this one. */
const beside = (href: string) => (href.startsWith("http") || href.startsWith("/photos/")) && { target: "_blank", rel: "noopener noreferrer", prefetch: false };

/** Every button on the site. With an `href` it goes to a page. `light`: for the dark bands. `wide`: as wide as what it stands in. */
export function Button({ look = "coral", kind = "normal", wide = false, ...rest }: { look?: keyof typeof LOOKS; kind?: keyof typeof KINDS; wide?: boolean } & (Pressed | Goes)) {
  const className = `btn ${LOOKS[look]}${KINDS[kind]}${wide ? " w-full" : ""}`;
  return "href" in rest ? <Link {...rest} {...beside(rest.href)} className={className} /> : <button type="button" {...rest} className={className} />;
}

const ROUND_LOOKS = {
  menu: "size-10 rounded-full bg-sky/16 text-charcoal transition-colors aria-expanded:bg-sky-deep aria-expanded:text-bone",
  close: "cert-lightbox-close",
};

/** One with only a sign in it. `label`: what it does, for screen readers. */
export function RoundButton({ label, look, ...rest }: { label: string; look: keyof typeof ROUND_LOOKS } & Omit<Pressed, "aria-label">) {
  return <button type="button" {...rest} aria-label={label} className={`inline-flex items-center justify-center ${ROUND_LOOKS[look]}`} />;
}

const TEXT_LOOKS = {
  underlined: "tap underline",
  back: "tap inline-flex items-center gap-1.5 text-sm font-extrabold text-sky-deep",
  more: "tap inline-flex items-center gap-1.5 font-heading text-sm font-extrabold text-sky-deep transition-all hover:gap-2.5",
  footer: "tap text-sm font-semibold text-bone/72 transition-colors hover:text-paper",
  credit: "tap font-semibold text-bone/75 transition-colors hover:text-paper",
};

/** One that reads as words in a line. */
export function TextButton({ look, ...rest }: { look: keyof typeof TEXT_LOOKS } & Pressed) {
  return <button type="button" {...rest} className={TEXT_LOOKS[look]} />;
}

/** A link in or under a text. */
export function TextLink({ look, ...rest }: { look: keyof typeof TEXT_LOOKS } & Goes) {
  return <Link {...rest} {...beside(rest.href)} className={TEXT_LOOKS[look]} />;
}

/** Two buttons beside each other, one over the other on a phone. */
export const ButtonRow = ({ children }: { children: ReactNode }) => <div className="flex flex-col justify-center gap-4 sm:flex-row">{children}</div>;
