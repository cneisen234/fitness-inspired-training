"use client";

import { type ComponentProps, useEffect, useRef, useState } from "react";

const PART_ON_SCREEN = 0.3;

/** Marks itself `data-seen` the first time it's on the screen, for what plays once. */
export function Seen(props: Omit<ComponentProps<"div">, "ref">) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        watch.disconnect();
        setSeen(true);
      },
      { threshold: PART_ON_SCREEN },
    );
    watch.observe(ref.current);
    return () => watch.disconnect();
  }, []);

  return <div {...props} ref={ref} data-seen={seen} />;
}
