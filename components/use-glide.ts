import { useEffect, useRef, useState } from "react";
import { SECOND } from "@/lib/dates";

const TAKES = 0.6 * SECOND;

/** A number that goes to `target` smoothly, slower as it gets there, and never past it. */
export function useGlide(target: number): number {
  const [value, setValue] = useState(target);
  const now = useRef(target);

  useEffect(() => {
    const from = now.current;
    if (from === target) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const began = performance.now();
    let frame = requestAnimationFrame(function step(time) {
      const part = still ? 1 : Math.min(1, Math.max(0, time - began) / TAKES);
      now.current = part === 1 ? target : from + (target - from) * (1 - (1 - part) ** 3);
      setValue(now.current);
      if (part < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return value;
}
