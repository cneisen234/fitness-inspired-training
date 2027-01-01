import Image from "next/image";

/** A photo in the site's frame, cropped to it. */
export default function PhotoFrame({ src, alt, shape, sizes }: { src: string; alt: string; shape: "portrait" | "wide"; sizes: string }) {
  return (
    <div className={`relative w-full overflow-hidden rounded-3xl border-2 border-border ${shape === "portrait" ? "aspect-4/5" : "aspect-video"}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" loading="eager" />
    </div>
  );
}
