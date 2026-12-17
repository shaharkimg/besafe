import Image from "next/image";

/**
 * Real photo when `src` is provided; otherwise an art-directed placeholder
 * that states exactly which photograph belongs here. Placeholders are listed
 * in MISSING_DETAILS.md. Never fill these with unrelated stock images.
 */
export function PhotoSlot({
  src,
  alt,
  brief,
  ratio = "4/5",
  className = "",
  priority = false,
  sizes = "(min-width: 1024px) 40vw, 100vw",
}: {
  src?: string | null;
  alt: string;
  /** Description of the photo to shoot or license */
  brief: string;
  ratio?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  if (src) {
    return (
      <div
        className={`relative overflow-hidden rounded-[var(--radius-panel)] bg-cream ${className}`}
        style={{ aspectRatio: ratio }}
      >
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  }
  return (
    <figure
      className={`relative overflow-hidden rounded-[var(--radius-panel)] border border-line bg-[radial-gradient(120%_90%_at_85%_10%,var(--sage-tint),transparent_60%),radial-gradient(90%_80%_at_10%_100%,var(--accent-tint),transparent_55%),var(--cream)] ${className}`}
      style={{ aspectRatio: ratio }}
      data-missing={`צילום: ${brief}`}
    >
      <figcaption className="absolute inset-x-0 bottom-0 p-5 text-[0.9rem] leading-snug text-ink-soft">
        <span className="mb-1 block font-semibold text-sage-deep">מקום לצילום</span>
        {brief}
      </figcaption>
      <span className="sr-only">{alt}</span>
    </figure>
  );
}
