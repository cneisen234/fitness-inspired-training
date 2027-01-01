import type { Accent } from "./Card";

// Her plates, dumbbells and steel, drawn once. A picture that uses them starts with <IronDefs />, once on a page.

const SHADES: Record<Accent, { light: string; face: string; side: string; shade: string; words: string }> = {
  sky: { light: "var(--sky-light)", face: "var(--sky)", side: "var(--sky-side)", shade: "var(--sky-shade)", words: "var(--ink)" },
  coral: { light: "var(--coral-light)", face: "var(--coral)", side: "var(--coral-deep)", shade: "var(--coral-shade)", words: "var(--ink)" },
  amber: { light: "var(--amber-light)", face: "var(--amber)", side: "var(--amber-side)", shade: "var(--amber-ink)", words: "var(--ink)" },
  deep: { light: "var(--deep-light)", face: "var(--sky-deep)", side: "var(--deep-side)", shade: "var(--deep-shade)", words: "var(--paper)" },
};
const COLORS = Object.keys(SHADES) as Accent[];
export const shadesOf = (color: Accent) => SHADES[color];

const Gradient = ({ id, to, stops }: { id: string; to: "down" | "right" | "corner"; stops: [number, string][] }) => (
  <linearGradient id={id} x1="0" y1="0" x2={to === "down" ? 0 : 1} y2={to === "right" ? 0 : 1}>
    {stops.map(([at, color]) => (
      <stop key={at} offset={at} stopColor={color} />
    ))}
  </linearGradient>
);

export function IronDefs() {
  return (
    <defs>
      {COLORS.map((c) => (
        <Gradient key={c} id={`iron-edge-${c}`} to="down" stops={[[0, SHADES[c].side], [0.13, SHADES[c].light], [0.3, SHADES[c].face], [0.7, SHADES[c].side], [1, SHADES[c].shade]]} />
      ))}
      {COLORS.map((c) => (
        <Gradient key={c} id={`iron-face-${c}`} to="corner" stops={[[0, SHADES[c].light], [0.45, SHADES[c].face], [1, SHADES[c].side]]} />
      ))}
      <Gradient id="steel" to="down" stops={[[0, "var(--steel-dark)"], [0.25, "var(--steel-light)"], [0.5, "var(--steel)"], [0.8, "var(--steel-dark)"], [1, "var(--steel-shade)"]]} />
      <Gradient id="rack" to="right" stops={[[0, "var(--rack-shade)"], [0.2, "var(--rack-light)"], [0.55, "var(--rack)"], [1, "var(--ink)"]]} />
      <pattern id="grip" width="5" height="5" patternUnits="userSpaceOnUse">
        <path d="M0 0L5 5M5 0L0 5" stroke="var(--ink)" strokeOpacity={0.45} strokeWidth={0.9} />
      </pattern>
    </defs>
  );
}

/** A plate on a bar, from the side, its face towards the middle. `side`: which end of the bar, `at`: where its face is. */
export function EdgePlate({ color, side, at, radius, thick }: { color: Accent; side: -1 | 1; at: number; radius: number; thick: number }) {
  const { light, side: dark, shade } = SHADES[color];
  const narrow = radius * 0.27;
  const back = at + side * thick;
  return (
    <>
      <ellipse cx={back} rx={narrow} ry={radius} fill={`url(#iron-edge-${color})`} />
      <rect x={Math.min(at, back)} y={-radius} width={thick} height={2 * radius} fill={`url(#iron-edge-${color})`} />
      <ellipse cx={at} rx={narrow} ry={radius} fill={`url(#iron-face-${color})`} stroke={light} strokeWidth={1.5} />
      <ellipse cx={at} rx={narrow * 0.88} ry={radius * 0.88} fill="none" stroke={shade} strokeOpacity={0.55} strokeWidth={2} />
      <ellipse cx={at} rx={narrow * 0.5} ry={radius * 0.5} fill={dark} stroke={light} strokeWidth={1.5} />
      <ellipse cx={at} rx={narrow * 0.2} ry={radius * 0.2} fill="url(#steel)" />
    </>
  );
}

/** A dumbbell standing on `y = 0`, its middle at `x = 0`, with its weight on the near end. */
export function Dumbbell({ color, radius: r, pounds }: { color: Accent; radius: number; pounds: number }) {
  const { light, shade, words } = SHADES[color];
  const narrow = r * 0.5;
  const thick = r * 0.62;
  const far = r * 2.16;
  const head = (x: number) => (
    <>
      <ellipse cx={x + thick} rx={narrow} ry={r} fill={`url(#iron-edge-${color})`} />
      <rect x={x} y={-r} width={thick} height={2 * r} fill={`url(#iron-edge-${color})`} />
      <ellipse cx={x} rx={narrow} ry={r} fill={`url(#iron-face-${color})`} stroke={light} strokeWidth={2} />
      <ellipse cx={x} rx={narrow * 0.82} ry={r * 0.82} fill="none" stroke={shade} strokeOpacity={0.45} strokeWidth={2} />
    </>
  );
  return (
    <g transform={`translate(${-r * 1.39} ${-r})`}>
      <ellipse cx={r * 1.3} cy={r} rx={r * 2.3} ry={r * 0.1} fill="var(--ink)" opacity={0.2} />
      {head(far)}
      <ellipse cx={far} rx={narrow * 0.3} ry={r * 0.3} fill="url(#steel)" />
      <rect x={thick} y={-r * 0.17} width={far - thick} height={r * 0.34} fill="url(#steel)" />
      <rect x={thick + narrow * 0.9} y={-r * 0.17} width={far - thick - narrow * 1.1} height={r * 0.34} fill="url(#grip)" />
      {head(0)}
      <text transform={`translate(0 ${r * 0.27}) scale(0.56 1)`} textAnchor="middle" className="font-slab font-extrabold" fontSize={r * 0.78} fill={words}>
        {pounds}
      </text>
    </g>
  );
}
