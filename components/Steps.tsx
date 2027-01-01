import type { Accent } from "./Card";
import { Dumbbell, IronDefs } from "./Iron";
import Title from "./Title";

const WEIGHTS: { pounds: number; radius: number; color: Accent }[] = [
  { pounds: 10, radius: 46, color: "sky" },
  { pounds: 25, radius: 66, color: "amber" },
  { pounds: 50, radius: 90, color: "coral" },
];

/** Her three steps along a shelf, each with a heavier dumbbell. */
export function Steps({ steps }: { steps: { title: string; body: string }[] }) {
  return (
    <ol className="dumbbell-steps">
      {steps.map((step, i) => (
        <li key={step.title}>
          <svg viewBox="-200 -184 400 184" aria-hidden="true">
            {i === 0 && <IronDefs />}
            <Dumbbell {...WEIGHTS[i]} />
          </svg>
          <div>
            <Title as="h3" look="card">
              {step.title}
            </Title>
            <p className="mt-2 leading-relaxed text-slate">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
