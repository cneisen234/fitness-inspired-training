/** The site's own mark: a heartbeat that runs flat, beats, and settles. Only decoration. `draw`: it draws itself in once. */
export function PulseLine({ color, height, draw = false }: { color: string; height: number; draw?: boolean }) {
  return (
    <svg viewBox="0 0 240 40" height={height} preserveAspectRatio="none" aria-hidden="true" className="block w-full">
      <path
        d="M0 20 H88 l6 -13 l7 26 l6 -20 l5 7 H140 l6 -18 l8 30 l5 -12 H240"
        fill="none"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className={draw ? "pulse-draw" : undefined}
      />
    </svg>
  );
}
