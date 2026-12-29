"use client";

import { useState } from "react";
import { type Contact, contactProblems, INTERESTS } from "@/lib/details";
import { sendForm } from "@/lib/send";
import { BotBox, ChoiceBox, Form, FormFoot, LongBox, Sent, TextBox, useForm } from "./form";
import { useKept } from "./use-kept";

const START: Contact = { name: "", email: "", phone: "", interest: INTERESTS[0], message: "" };

export default function ContactForm() {
  const [contact, change] = useKept("contact", START);
  const [company, setCompany] = useState("");
  const [sent, setSent] = useState(false);

  const form = useForm(contactProblems(contact), async () => {
    const answer = await sendForm("/api/contact", "contact", { ...contact, company });
    if (!answer.ok) return answer;
    change(START);
    setSent(true);
  });

  if (sent)
    return (
      <Sent title="Message sent!" again="Send another" onAgain={() => setSent(false)}>
        Thanks for reaching out — Ashley will get back to you soon.
      </Sent>
    );

  return (
    <Form form={form}>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextBox label="Name" name="name" required autoComplete="name" placeholder="Jamie Rivera" value={contact.name} onChange={(name) => change({ name })} />
        <TextBox label="Email" name="email" kind="email" required placeholder="you@email.com" value={contact.email} onChange={(email) => change({ email })} />
      </div>
      <TextBox label="Phone" name="phone" kind="phone" optional placeholder="(555) 123-4567" value={contact.phone} onChange={(phone) => change({ phone })} />
      <ChoiceBox label="I'm interested in" name="interest" options={INTERESTS} value={contact.interest} onChange={(interest) => change({ interest })} />
      <LongBox label="Your goals" name="message" required rows={4} placeholder="Tell me a little about what you're hoping to work on..." value={contact.message} onChange={(message) => change({ message })} />
      <BotBox value={company} onChange={setCompany} />
      <FormFoot form={form} sending="Sending…">
        Send message
      </FormFoot>
    </Form>
  );
}
