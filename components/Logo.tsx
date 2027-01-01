/** The fist and dumbbell from her logo, in any color. Its picture is used as a stencil. */
export function Emblem({ width, color }: { width: number; color: string }) {
  return <span aria-hidden="true" className="emblem inline-block" style={{ width, backgroundColor: color }} />;
}

/** The emblem on its blue tile, beside the name. */
export function EmblemBadge() {
  return (
    <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-[0.77rem] border-2 border-ink bg-sky-deep shadow-(--shadow-badge)">
      <Emblem width={30} color="var(--paper)" />
    </span>
  );
}

/** The line under her logo, in its own lettering, as wide as what it stands in. */
export const Slogan = ({ color, label }: { color: string; label: string }) => <span role="img" aria-label={label} className="slogan block w-full" style={{ backgroundColor: color }} />;
