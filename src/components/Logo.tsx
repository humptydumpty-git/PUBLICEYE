import Link from "next/link";
import { SITE } from "@/lib/data";

/**
 * Recreates the supplied logo from the brand brief:
 *  - A bold red circle containing "THE PUBLIC" in white
 *  - Black "EYE" wordmark next to it, with a simple eye icon underneath
 * Rendered as scalable inline SVG so it stays crisp at any size.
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
  const svg = (
    <svg
      width={width}
      height={width * (84 / 280)}
      viewBox="0 0 280 84"
      role="img"
      aria-label={`${SITE.name} logo`}
      className={className}
    >
      {/* Red circle with THE PUBLIC */}
      <circle cx="42" cy="42" r="38" fill="#E30613" />
      <text
        x="42"
        y="36"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, system-ui, sans-serif"
        fontWeight="800"
        fontSize="17"
        letterSpacing="0.5"
      >
        THE
      </text>
      <text
        x="42"
        y="56"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, system-ui, sans-serif"
        fontWeight="800"
        fontSize="17"
        letterSpacing="0.5"
      >
        PUBLIC
      </text>

      {/* EYE wordmark */}
      <text
        x="100"
        y="40"
        fill="#111111"
        fontFamily="Inter, system-ui, sans-serif"
        fontWeight="900"
        fontSize="34"
        letterSpacing="1"
      >
        EYE
      </text>

      {/* Simple eye icon underneath EYE */}
      <g transform="translate(112,66)">
        <path
          d="M -34 0 C -20 -12, 20 -12, 34 0 C 20 12, -20 12, -34 0 Z"
          fill="none"
          stroke="#111111"
          strokeWidth="2.5"
        />
        <circle cx="0" cy="0" r="7" fill="#E30613" />
        <circle cx="0" cy="0" r="2.5" fill="#111111" />
      </g>
    </svg>
  );

  if (!withLink) return svg;
  return (
    <Link href="/" aria-label={`${SITE.name} — home`} className="inline-flex">
      {svg}
    </Link>
  );
}
