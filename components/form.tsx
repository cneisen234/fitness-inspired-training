"use client";

// The site's one form and its boxes. A page says what it asks and what's wrong with it; the rest is done here: what's
// wrong stands at its box, the first one gets the cursor, and it's sent once however often the button is pressed.

import { createContext, useContext, useEffect, useId, useRef, useState, type ComponentProps, type ReactNode } from "react";
import type { Problems } from "@/lib/details";
import type { Refused } from "@/lib/refuse";
import { Button, TextButton } from "./Button";
import { Note } from "./Card";
import { DoneMark } from "./Icon";
import { RecaptchaNote } from "./RecaptchaNote";
import Title from "./Title";

const Wrong = createContext<Problems>({});

/** `boxes`: a label over each box. `letter`: the boxes are blanks in a handwritten note. */
type Look = "boxes" | "letter";
const InLook = createContext<Look>("boxes");
const FORMS = { boxes: "space-y-4", letter: "letter" };

/** `problems`: what's wrong now, by box. `send`: what to say when it didn't go through, nothing when it did. */
export function useForm(problems: Problems, send: () => Promise<Refused | undefined>) {
  const [tried, setTried] = useState(0);
  const [sending, setSending] = useState(false);
  const [refused, setRefused] = useState<Refused>();
  const busy = useRef(false);

  async function submit() {
    if (busy.current) return;
    setRefused(undefined);
    setTried((n) => n + 1);
    if (Object.keys(problems).length) return;
    busy.current = true;
    setSending(true);
    try {
      const answer = await send();
      setRefused(answer);
      setTried((n) => (answer ? n + 1 : 0));
    } catch (err) {
      console.error("[form] sending failed:", err);
      setRefused({ ok: false, message: "Something went wrong. Please try again." });
    } finally {
      busy.current = false;
      setSending(false);
    }
  }

  return { submit, sending, tried, message: refused?.message, refresh: refused?.refresh, wrong: tried ? { ...refused?.problems, ...problems } : {} };
}

/** `pays`: its button costs money, so only a press on the button sends it, never Enter in a box. */
export function Form({ form, look = "boxes", pays = false, children }: { form: ReturnType<typeof useForm>; look?: Look; pays?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLFormElement>(null);
  const { tried } = form;
  useEffect(() => {
    if (tried) ref.current?.querySelector<HTMLElement>('[aria-invalid="true"], [data-wrong]')?.focus();
  }, [tried]);
  return (
    <form
      ref={ref}
      noValidate
      className={FORMS[look]}
      onKeyDown={(e) => {
        if (pays && e.key === "Enter" && e.target instanceof HTMLInputElement) e.preventDefault();
      }}
      onSubmit={(e) => {
        e.preventDefault();
        void form.submit();
      }}
    >
      <InLook value={look}>
        <Wrong value={form.wrong}>{children}</Wrong>
      </InLook>
    </form>
  );
}

/** Beside what only a fresh page can fix. What's typed is still there after it (use-kept.ts). */
const RefreshButton = () => (
  <TextButton look="underlined" onClick={() => window.location.reload()}>
    Refresh the page
  </TextButton>
);

/** The button that sends it, and under it what's to know, so nothing moves the button. */
export function FormFoot({ form, sending, ready = true, children, note }: { form: ReturnType<typeof useForm>; sending: string; ready?: boolean; children: ReactNode; note?: string }) {
  const isLetter = useContext(InLook) === "letter";
  const small = `text-xs leading-relaxed text-stone ${isLetter ? "letter-small" : "text-center"}`;
  return (
    <>
      <div className={isLetter ? "mt-6 font-body leading-normal" : ""}>
        <Button type="submit" kind="big" wide={!isLetter} aria-disabled={form.sending || !ready}>
          {form.sending ? sending : children}
        </Button>
        <div role="alert">
          {form.message && (
            <div className="mt-4">
              <Note>
                {form.message} {form.refresh && <RefreshButton />}
              </Note>
            </div>
          )}
        </div>
      </div>
      {note && <p className={small}>{note}</p>}
      <p className={small}>
        <RecaptchaNote />
      </p>
    </>
  );
}

/** What's wrong with something that isn't a box (the stars): said there, and it takes the cursor. */
export function Problem({ of }: { of: string }) {
  const words = useContext(Wrong)[of];
  return words ? (
    <p data-wrong tabIndex={-1} role="alert" className="problem mt-1.5">
      {words}
    </p>
  ) : null;
}

type Given = { label: string; name: string; value: string; onChange: (value: string) => void; required?: boolean; optional?: boolean; };
type BoxProps<Tag extends "input" | "select" | "textarea"> = Given & Omit<ComponentProps<Tag>, keyof Given | "className" | "type" | "id">;

function useBox({ label, name, required, optional }: Omit<Given, "value" | "onChange">) {
  const id = useId();
  const words = useContext(Wrong)[name];
  const isLetter = useContext(InLook) === "letter";
  const asked = optional ? `${label} (optional)` : label;
  return {
    isLetter,
    words,
    box: { id, name, className: isLetter ? "blank" : "box", "aria-required": required, "aria-invalid": words ? true : undefined, "aria-describedby": words ? `${id}-says` : undefined },
    around: (box: ReactNode) =>
      isLetter ? (
        <span className="blank-place">
          <label htmlFor={id} className="sr-only">
            {asked}
          </label>
          {box}
          {words && (
            <span id={`${id}-says`} className="problem">
              {words}
            </span>
          )}
        </span>
      ) : (
        <div>
          <label htmlFor={id} className="mb-1.5 block text-sm font-bold">
            {asked}
          </label>
          {box}
          {words && (
            <p id={`${id}-says`} className="problem mt-1.5">
              {words}
            </p>
          )}
        </div>
      ),
  };
}

const KINDS = {
  text: {},
  email: { type: "email", inputMode: "email", autoCapitalize: "none", autoComplete: "email", spellCheck: false },
  phone: { type: "tel", inputMode: "tel", autoComplete: "tel" },
} as const satisfies Record<string, ComponentProps<"input">>;

export function TextBox({ kind = "text", label, name, value, onChange, required, optional, ...rest }: BoxProps<"input"> & { kind?: keyof typeof KINDS }) {
  const { box, around } = useBox({ label, name, required, optional });
  return around(<input {...KINDS[kind]} {...rest} {...box} value={value} onChange={(e) => onChange(e.target.value)} />);
}

export function LongBox({ label, name, value, onChange, required, optional, ...rest }: BoxProps<"textarea">) {
  const { box, around, isLetter, words } = useBox({ label, name, required, optional });
  const ref = useRef<HTMLTextAreaElement>(null);
  // In the letter there's no edge to scroll in: it's as tall as what's written.
  useEffect(() => {
    const el = ref.current;
    if (!el || !isLetter) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [isLetter, value]);

  if (!isLetter) return around(<textarea {...rest} {...box} value={value} onChange={(e) => onChange(e.target.value)} />);
  return (
    <div className="goals">
      <label htmlFor={box.id}>{label}</label>
      <textarea {...rest} {...box} ref={ref} className="blank-goals" value={value} onChange={(e) => onChange(e.target.value)} />
      {words && (
        <p id={box["aria-describedby"]} className="problem">
          {words}
        </p>
      )}
    </div>
  );
}

export function ChoiceBox({ options, label, name, value, onChange, required, optional, ...rest }: BoxProps<"select"> & { options: string[] }) {
  const { box, around } = useBox({ label, name, required, optional });
  return around(
    <select {...rest} {...box} value={value} onChange={(e) => onChange(e.target.value)}>
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>,
  );
}

/** Bots fill in every box; people never see this one. */
export function BotBox({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px]">
      <TextBox label="Company" name="company" tabIndex={-1} autoComplete="off" value={value} onChange={onChange} />
    </div>
  );
}

/** What stands in a form's place once it went through. It takes the cursor. */
export function Sent({ title, again, onAgain, children }: { title: string; again: string; onAgain: () => void; children: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <div className="py-8 text-center">
      <DoneMark />
      <div className="mt-4">
        <Title as="h3" look="card" ref={ref} tabIndex={-1}>
          {title}
        </Title>
      </div>
      <p className="mx-auto mt-2 mb-6 max-w-sm text-slate">{children}</p>
      <Button look="outline" onClick={onAgain}>
        {again}
      </Button>
    </div>
  );
}
