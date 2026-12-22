import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/data";

/**
 * Official The Public Eye logo (supplied brand artwork, stored as
 * public/logo.png). Rendered with next/image so it stays sharp and
 * lazy/eager-appropriate; CSS width wins over the intrinsic size so it
 * scales down on narrow phones instead of overflowing the header.
 */
export default function Logo({
  width = 230,
  withLink = true,
  className = "",
}: {
  width?: number;
  withLink?: boolean;
  className?: string;
}) {
  const img = (
    <Image
      src="/logo.png"
      alt={`${SITE.name} logo`}
      width={width}
      height={Math.round((width * 665) / 983)}
      priority
      className={`h-auto max-w-full ${className}`}
    />
  );
  if (!withLink) return img;
  return (
    <Link href="/" aria-label={`${SITE.name} — home`} className="inline-flex">
      {img}
    </Link>
  );
}
