"use client";

import { useState } from "react";
import { MOST_STARS, type NewReview, reviewProblems } from "@/lib/details";
import { sendForm } from "@/lib/send";
import { BotBox, Form, FormFoot, LongBox, Problem, Sent, TextBox, useForm } from "./form";
import Icon from "./Icon";
import { useKept } from "./use-kept";

const START: NewReview = { name: "", email: "", duration: "", message: "", rating: 0 };

export default function ReviewForm() {
  const [review, change] = useKept("review", START);
  const [company, setCompany] = useState("");
  const [sent, setSent] = useState(false);

  const form = useForm(reviewProblems(review), async () => {
    const answer = await sendForm("/api/reviews", "review", { ...review, company });
    if (!answer.ok) return answer;
    change(START);
    setSent(true);
  });

  if (sent)
    return (
      <Sent title="Thank you!" again="Leave another" onAgain={() => setSent(false)}>
        Thanks for sharing your experience — Ashley reviews each one personally before it goes up on the site.
      </Sent>
    );

  return (
    <Form form={form}>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextBox label="Name" name="name" required autoComplete="name" placeholder="Jamie Rivera" value={review.name} onChange={(name) => change({ name })} />
        <TextBox label="Email" name="email" kind="email" optional placeholder="you@email.com" value={review.email} onChange={(email) => change({ email })} />
      </div>
      <Stars value={review.rating} onChange={(rating) => change({ rating })} />
      <TextBox label="How long have you trained with Ashley?" name="duration" optional placeholder="e.g. About a year" value={review.duration} onChange={(duration) => change({ duration })} />
      <LongBox label="Your review" name="message" required rows={4} placeholder="Share how training with Ashley has gone for you..." value={review.message} onChange={(message) => change({ message })} />
      <BotBox value={company} onChange={setCompany} />
      <FormFoot form={form} sending="Sending…" note="Reviews are read by Ashley and published after approval.">
        Submit review
      </FormFoot>
    </Form>
  );
}

function Stars({ value, onChange }: { value: number; onChange: (stars: number) => void }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div>
      <p id="stars" className="mb-1.5 text-sm font-bold">
        Your rating
      </p>
      <div role="group" aria-labelledby="stars" className="flex items-center gap-1.5" onMouseLeave={() => setHovered(0)}>
        {Array.from({ length: MOST_STARS }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            type="button"
            aria-label={n === 1 ? "1 star" : `${n} stars`}
            aria-pressed={value === n}
            onMouseEnter={() => setHovered(n)}
            onClick={() => onChange(n)}
            className={`p-1 transition-transform hover:scale-110 ${n <= (hovered || value) ? "text-amber" : "text-stone"}`}
          >
            <Icon name="star" size={30} />
          </button>
        ))}
        {value > 0 && (
          <span className="ml-2 text-sm font-bold text-stone">
            {value}/{MOST_STARS}
          </span>
        )}
      </div>
      <Problem of="rating" />
    </div>
  );
}
