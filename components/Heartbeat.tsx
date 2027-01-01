import { Seen } from "./Seen";

/** The top edge of a section: her heartbeat. What rises over the line is the section's own color, what dips under it the one above's. */
export function Heartbeat() {
  return (
    <Seen className="heartbeat" aria-hidden="true">
      <svg viewBox="0 0 110 90" preserveAspectRatio="none">
        <g>
          <path fill="var(--ground)" d="M0 46V45L16 36L29 45V46ZM40 46V45L51 10L58.5 45V46ZM77 46V45L93 34L110 45V46Z" />
          <path fill="var(--above)" d="M29 44V45L38 52L40 45V44ZM58.5 44V45L66 80L77 45V44Z" />
          <path fill="none" stroke="var(--coral-deep)" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" d="M0 45L16 36L29 45L38 52L51 10L66 80L77 45L93 34L110 45" />
        </g>
      </svg>
    </Seen>
  );
}
