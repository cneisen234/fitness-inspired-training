/** "$45.00" for 4500. */
export const formatCents = (cents: number): string => `$${(cents / 100).toFixed(2)}`;
