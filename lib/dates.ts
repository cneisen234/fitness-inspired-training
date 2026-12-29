// Every date on the site, always by Ashley's own clock.

import { site } from "@/lib/site";

export const SECOND = 1000;

const written = (options: Intl.DateTimeFormatOptions) => {
  const format = new Intl.DateTimeFormat("en-US", { timeZone: site.timeZone, ...options });
  return (date: Date) => format.format(date);
};

/** "December 29, 2026" */
export const dayLabel = written({ year: "numeric", month: "long", day: "numeric" });
export const yearLabel = written({ year: "numeric" });
