import type { ReactNode } from "react";
import { Card } from "./Card";
import Title from "./Title";

/** A whole page that only has one thing to say. `above`: over its title. `below`: under the card. `glow`: coral light in its corner. */
export default function Message({ above, title, below, buttons, glow = false, children }: { above?: ReactNode; title: ReactNode; below?: ReactNode; buttons: ReactNode; glow?: boolean; children: ReactNode }) {
  return (
    <section className="dot-grid relative overflow-hidden">
      {glow && <div className="glow glow-top bg-radial from-coral to-transparent to-70% opacity-25" />}
      <div className="relative container mx-auto px-4 py-20 md:py-28">
        <Card look="hard" accent="coral" className="fade-up mx-auto max-w-xl p-8 text-center md:p-12">
          {above}
          <Title as="h1" look="lost">
            {title}
          </Title>
          {children}
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">{buttons}</div>
        </Card>
        {below}
      </div>
    </section>
  );
}
