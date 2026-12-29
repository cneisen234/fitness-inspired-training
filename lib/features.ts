// The pages that follow an add-on in Pilot Light: while it's off, they aren't in the menus and answer 404.

import "server-only";
import { notFound } from "next/navigation";
import { isAddonOn } from "@/lib/pilot-light";

const ADDONS = { shop: "ecommerce", blog: "cms", reviews: "reviews" } as const;

export const isOn = (feature: keyof typeof ADDONS): Promise<boolean> => isAddonOn(ADDONS[feature]);

export async function requireFeature(feature: keyof typeof ADDONS): Promise<void> {
  if (!(await isOn(feature))) notFound();
}
