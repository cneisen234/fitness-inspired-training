import type { ReactNode } from "react";

const ICONS = {
  device: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.4" />
      <path d="M10.5 18.5h3M9.5 7l1.6 1.6L14 5.7" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="0.6" />
    </>
  ),
  medal: (
    <>
      <circle cx="12" cy="14.5" r="5.5" />
      <path d="M12 12v2.5l1.6 1M8.5 9L6 3.5M15.5 9L18 3.5M9.5 6.5h5" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12.2l2.6 2.6L16 9.4" />
    </>
  ),
  heart: <path d="M12 20s-7-4.5-7-9.5A3.8 3.8 0 0112 7.5 3.8 3.8 0 0119 10.5c0 5-7 9.5-7 9.5z" />,
  tick: <path d="M20 6 9 17l-5-5" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  zoom: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3M11 8v6M8 11h6" />
    </>
  ),
  star: <path fill="currentColor" stroke="none" d="M12 2.5l2.9 5.9 6.5.95-4.7 4.58 1.11 6.47L12 17.4l-5.81 3.06 1.11-6.47-4.7-4.58 6.5-.95z" />,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof ICONS;

/** A line drawing, in the color of the words around it. `size`: in pixels. `line`: how thick its lines are, on its own grid of 24. */
export default function Icon({ name, size, line = 1.9 }: { name: IconName; size: number; line?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={line} strokeLinecap="round" strokeLinejoin="round" className="shrink-0" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

const TILES = { small: { shape: "size-11 rounded-xl", icon: 22 }, big: { shape: "size-16 rounded-2xl", icon: 30 } };

/** An icon on a soft square. */
export function IconTile({ name, size = "small", coral = false }: { name: IconName; size?: keyof typeof TILES; coral?: boolean }) {
  const { shape, icon } = TILES[size];
  return (
    <span className={`flex shrink-0 items-center justify-center ${shape} ${coral ? "bg-coral-soft text-coral-deep" : "bg-sky-soft text-sky-deep"}`}>
      <Icon name={name} size={icon} />
    </span>
  );
}

/** The round tick of something that went through. */
export function DoneMark({ big = false }: { big?: boolean }) {
  return (
    <div className={`mx-auto flex items-center justify-center rounded-full bg-sky-soft text-sky-deep ${big ? "size-16" : "size-14"}`}>
      <Icon name="tick" size={big ? 32 : 28} line={2.4} />
    </div>
  );
}
