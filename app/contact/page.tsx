import type { Metadata } from "next";
import { Card } from "@/components/Card";
import ContactForm from "@/components/ContactForm";
import { EndBand, PageHead, Section } from "@/components/Page";
import Title, { FormHead, Lit } from "@/components/Title";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name} to start in-person or online training with ${site.trainer}.`,
};

const steps = [
  { title: "You reach out", body: "Tell me your goals and how you’d like to train — in person, online, or a mix." },
  { title: "We talk it through", body: "I’ll follow up to learn more and recommend the right way to get started." },
  { title: "We start training", body: "I build your plan and we get to work — in the gym or in your ABC Trainerize app." },
];

export default function Contact() {
  return (
    <>
      <PageHead
        eyebrow="Contact"
        title={
          <>
            Let&apos;s get <Lit color="coral">started</Lit>
          </>
        }
      >
        Ready to train, or just have a question? Reach out and we&apos;ll figure out the best way to hit your goals together.
      </PageHead>

      <Section>
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <Card look="panel" accent="coral" className="p-7 md:p-9">
              <FormHead title="Reach out">Ask about training or say hello. Spam protection keeps this inbox for real people only.</FormHead>
              <ContactForm />
            </Card>
          </div>
          <div className="lg:col-span-2">
            <Card look="spine" accent="amber" className="p-7">
              <Title as="h2" look="small">
                What happens next
              </Title>
              <ol className="mt-4 space-y-4">
                {steps.map((step, i) => (
                  <li key={step.title} className="flex gap-3">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-coral font-heading text-sm font-extrabold tracking-brand text-ink">{i + 1}</span>
                    <div>
                      <span className="block text-sm font-extrabold">{step.title}</span>
                      <span className="text-sm text-slate">{step.body}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </Card>
          </div>
        </div>
      </Section>

      <EndBand look="close">However you want to train, it starts with a message. I&apos;m looking forward to hearing from you.</EndBand>
    </>
  );
}
