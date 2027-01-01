import { site } from "@/lib/site";
import { Emblem, Slogan } from "./Logo";

/** A page out of her notebook, taped up: her logo's dumbbell, and its line in its own lettering. */
export const NotebookPage = () => (
  <div className="notebook-page taped mx-auto flex max-w-lg flex-col items-center px-6 py-14 md:px-8">
    <Emblem width={300} color="var(--pen-blue)" />
    <Slogan color="var(--coral-ink)" label={site.tagline} />
  </div>
);
