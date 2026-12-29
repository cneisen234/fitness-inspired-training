import Image from "next/image";
import type { ReactNode } from "react";

/** A photo in the site's frame, cropped to it. `children`: a label on it. */
export default function PhotoFrame({ src, alt, shape, sizes, children }: { src: string; alt: string; shape: "portrait" | "wide"; sizes: string; children?: ReactNode }) {
  return (
    <div className={`relative w-full overflow-hidden rounded-3xl border-2 border-border ${shape === "portrait" ? "aspect-4/5" : "aspect-video"}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" loading="eager" />
      {children && <div className="absolute bottom-4 left-4 flex">{children}</div>}
    </div>
  );
}
