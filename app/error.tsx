"use client";

import { useEffect, useTransition } from "react";
import { Button } from "@/components/Button";
import Message from "@/components/Message";

export default function PageDidntLoad({ error, retry }: { error: unknown; retry: () => void }) {
  const [trying, startTrying] = useTransition();
  useEffect(() => console.error("[page] It didn't load:", error), [error]);
  return (
    <Message
      title="This page didn’t load"
      buttons={
        <Button kind="big" aria-disabled={trying} onClick={() => startTrying(retry)}>
          {trying ? "Trying…" : "Try again"}
        </Button>
      }
    >
      <p className="mt-3 text-lg text-slate">Please try again in a moment.</p>
    </Message>
  );
}
