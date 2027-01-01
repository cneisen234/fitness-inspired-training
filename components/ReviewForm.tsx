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
      <div className="letter">
        <Sent title="Thank you!" again="Leave another" onAgain={() => setSent(false)}>
          Thanks for sharing your experience — Ashley reviews each one personally before it goes up on the site.
        </Sent>
      </div>
    );

  return (
    <Form form={form} look="letter">
      <p>
        I&rsquo;m <TextBox label="Name" name="name" required autoComplete="name" placeholder="your name" size={10} value={review.name} onChange={(name) => change({ name })} />. I&rsquo;ve trained with Ashley for{" "}
        <TextBox label="How long have you trained with Ashley?" name="duration" optional placeholder="about a year" size={14} value={review.duration} onChange={(duration) => change({ duration })} />. My email is{" "}
        <TextBox label="Email" name="email" kind="email" optional placeholder="optional" size={15} value={review.email} onChange={(email) => change({ email })} />.
      </p>
      <Stars value={review.rating} onChange={(rating) => change({ rating })} />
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
    <div className="letter-stars">
      <span id="stars">My rating:</span>
      <div role="group" aria-labelledby="stars" className="flex items-center sm:gap-1.5" onMouseLeave={() => setHovered(0)}>
        {Array.from({ length: MOST_STARS }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            type="button"
            aria-label={n === 1 ? "1 star" : `${n} stars`}
            aria-pressed={value === n}
            onMouseEnter={() => setHovered(n)}
            onClick={() => onChange(n)}
            className={`p-0.5 transition-transform sm:p-1 hover:scale-110 ${n <= (hovered || value) ? "text-amber" : "text-stone"}`}
          >
            <Icon name="star" size={30} />
          </button>
        ))}
        {value > 0 && (
          <span className="ml-2">
            {value}/{MOST_STARS}
          </span>
        )}
      </div>
      <Problem of="rating" />
    </div>
  );
}
