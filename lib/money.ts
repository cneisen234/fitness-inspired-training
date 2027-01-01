/** "$45" for 4500, and "$45.50" for 4550. */
export const shortCents = (cents: number): string => formatCents(cents).replace(/\.00$/, "");

/** "$45.00" for 4500. */
export const formatCents = (cents: number): string => `$${(cents / 100).toFixed(2)}`;
