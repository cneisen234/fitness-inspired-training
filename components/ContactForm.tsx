"use client";

import Image from "next/image";
import { type ReactNode, useState } from "react";
import { type Contact, contactProblems, INTERESTS } from "@/lib/details";
import { sendForm } from "@/lib/send";
import { notSure, services, site } from "@/lib/site";
import { BotBox, ChoiceBox, Form, FormFoot, LongBox, Sent, TextBox, useForm } from "./form";
import Icon from "./Icon";
import Title from "./Title";
import { useKept } from "./use-kept";

const START: Contact = { name: "", email: "", phone: "", interest: INTERESTS[0], message: "" };

/** The contact form, as a note written to Ashley. Beside it: the service they're asking about, in her words, and `children`. */
export default function ContactForm({ children }: { children: ReactNode }) {
  const [contact, change] = useKept("contact", START);
  const [company, setCompany] = useState("");
  const [sent, setSent] = useState(false);

  const form = useForm(contactProblems(contact), async () => {
    const answer = await sendForm("/api/contact", "contact", { ...contact, company });
    if (!answer.ok) return answer;
    change(START);
    setSent(true);
  });

  const letter = sent ? (
    <div className="letter">
      <Sent title="Message sent!" again="Send another" onAgain={() => setSent(false)}>
        Thanks for reaching out — Ashley will get back to you soon.
      </Sent>
    </div>
  ) : (
    <Form form={form} look="letter">
      <p>Hi Ashley,</p>
      <p>
        I&rsquo;m <TextBox label="Name" name="name" required autoComplete="name" placeholder="your name" size={10} value={contact.name} onChange={(name) => change({ name })} />. You can email me at{" "}
        <TextBox label="Email" name="email" kind="email" required placeholder="you@email.com" size={15} value={contact.email} onChange={(email) => change({ email })} /> or call me at{" "}
        <TextBox label="Phone" name="phone" kind="phone" optional placeholder="phone, if you like" size={15} value={contact.phone} onChange={(phone) => change({ phone })} />. I&rsquo;m interested in{" "}
        <ChoiceBox label="I'm interested in" name="interest" options={INTERESTS} value={contact.interest} onChange={(interest) => change({ interest })} />.
      </p>
      <LongBox label="Your goals" name="message" required rows={4} placeholder="Tell me a little about what you're hoping to work on..." value={contact.message} onChange={(message) => change({ message })} />
      <BotBox value={company} onChange={setCompany} />
      <FormFoot form={form} sending="Sending…">
        Send message
      </FormFoot>
    </Form>
  );
  const service = services.find((s) => s.interest === contact.interest) ?? notSure;
  return (
    <div className="grid items-start gap-10 lg:grid-cols-[2fr_1fr] lg:gap-14">
      {letter}
      <div>
        <div className="relative size-30 overflow-hidden rounded-full border-5 border-paper shadow-lg">
          <Image src="/Ashley.webp" alt={site.trainer} fill sizes="120px" className="object-cover object-[50%_34%]" />
        </div>
        <div aria-live="polite" className="mt-4 lg:min-h-80">
          <Title as="h2" look="card">
            {service.name}
          </Title>
          <p className="mt-1 font-bold text-coral-ink">{service.tagline}</p>
          <p className="mt-3 leading-relaxed text-slate">{service.description}</p>
          <ul className="mt-4 space-y-2">
            {service.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5 font-semibold">
                <span className="mt-1 text-coral-deep">
                  <Icon name="tick" size={18} line={3} />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8">{children}</div>
      </div>
    </div>
  );
}
