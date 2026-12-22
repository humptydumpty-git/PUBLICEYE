import Image from "next/image";
import { getCategory } from "@/lib/data";
import { CategorySlug } from "@/lib/types";

/**
 * Article imagery (P6 media pipeline).
 *
 * When an article has an `image`, it is rendered through next/image
 * (automatic AVIF/WebP, responsive srcset, lazy loading) so pages stay
 * light on mobile data. When it doesn't, we fall back to the original
 * self-contained, brand-themed SVG placeholder artwork — so the site
 * never shows a broken external image.
 */
export default function Thumbnail({
  seed,
  category,
  youtubeId,
  image,
  imageAlt,
  priority = false,
  sizes,
  className = "",
  rounded = "rounded-xl",
}: {
  seed: string;
  category: CategorySlug;
  youtubeId?: string;
  /** Featured photo (public path or remote CDN URL). */
  image?: string;
  /** Alt text for the featured photo. */
  imageAlt?: string;
  /** Preload this image (use only for above-the-fold heroes). */
  priority?: boolean;
  /** Responsive sizes hint for next/image. */
  sizes?: string;
  className?: string;
  rounded?: string;
}) {
  const cat = getCategory(category);
  // Deterministic hue shift from the seed so each story looks distinct.
  const hue =
    (seed.split("").reduce((a, c) => a + c.charCodeAt(0), 0) * 7) % 40;

  return (
    <div
      className={`relative overflow-hidden ${rounded} ${className}`}
      style={{ aspectRatio: "16 / 10" }}
      aria-hidden={image ? undefined : "true"}
    >
      {image ? (
        <Image
          src={image}
          alt={imageAlt ?? ""}
          fill
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          sizes={sizes ?? "(max-width: 768px) 100vw, 400px"}
          className="object-cover"
        />
      ) : (
        <>
          <div
            className={`absolute inset-0 bg-gradient-to-br ${cat.gradient}`}
            style={{ filter: `hue-rotate(${hue}deg)` }}
          />
          {/* Soft vignette + grid texture */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_55%)]" />
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.6) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.6) 1px,transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          {/* Eye watermark */}
          <svg
            className="absolute inset-0 m-auto h-1/3 w-1/3 text-white/20"
            viewBox="0 0 100 60"
            fill="none"
          >
            <path
              d="M5 30 C20 8, 80 8, 95 30 C80 52, 20 52, 5 30 Z"
              stroke="currentColor"
              strokeWidth="4"
            />
            <circle cx="50" cy="30" r="11" fill="currentColor" />
          </svg>
          {/* Watermark label */}
          <span className="absolute bottom-2 right-3 text-[10px] font-bold uppercase tracking-widest text-white/70">
            The Public Eye
          </span>
        </>
      )}
      {youtubeId && (
        <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 backdrop-blur sm:h-14 sm:w-14" aria-hidden>
          <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-white">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      )}
    </div>
  );
}
