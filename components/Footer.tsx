import Image from "next/image";
import type { ReactNode } from "react";
import { yearLabel } from "@/lib/dates";
import type { SiteFooterColumn } from "@/lib/pilot-light";
import { site } from "@/lib/site";
import { Button, TextLink } from "./Button";
import { Heartbeat } from "./Heartbeat";
import { RecaptchaNote } from "./RecaptchaNote";
import Title from "./Title";

const Column = ({ title, children }: { title: string; children: ReactNode }) => (
  <div>
    <div className="mb-4">
      <Title as="h2" look="column">
        {title}
      </Title>
    </div>
    {children}
  </div>
);

export default function Footer({ columns }: { columns: SiteFooterColumn[] }) {
  return (
    <footer className="lanes-dark ground-ink relative mt-auto bg-ink">
      <Heartbeat />
      <div className="container mx-auto px-4 py-16">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Image src="/FIT-Logo-alpha.png" alt={`${site.name} logo`} width={1560} height={2000} className="h-auto w-40 logo-white" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-bone/72">Personalized strength and fitness coaching — in person or online — built around your goals.</p>
            <p className="mt-3 text-xs font-semibold tracking-[0.18em] text-sky uppercase">Est. {site.established}</p>
          </div>

          {columns.map((c) => (
            <Column key={c.title} title={c.title}>
              <ul className="space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <TextLink look="footer" href={l.href}>
                      {l.label}
                    </TextLink>
                  </li>
                ))}
              </ul>
            </Column>
          ))}

          <Column title="Get in Touch">
            <p className="mb-7 text-sm leading-relaxed text-bone/72">Ready to start, or have a question? The contact page is the fastest way to reach me.</p>
            <Button look="light" kind="small" href="/contact">
              Start Training
            </Button>
          </Column>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-bone/14 pt-6 text-xs text-bone/55 sm:flex-row">
          <p>
            &copy; {yearLabel(new Date())} {site.name}. All rights reserved.
          </p>
          <p>
            Website by{" "}
            <TextLink look="credit" href="https://www.kindlingdigital.org/">
              Kindling Digital
            </TextLink>
          </p>
        </div>
        <p className="mt-3 text-center text-xs text-bone/55 sm:text-left">
          <RecaptchaNote />
        </p>
      </div>
    </footer>
  );
}
