import Link from "next/link";
import { getBreaking } from "@/lib/data";

export default function BreakingTicker() {
  const breaking = getBreaking();
  if (breaking.length === 0) return null;

  // Duplicate the list so the marquee loops seamlessly.
  const items = [...breaking, ...breaking];

  return (
    <div className="bg-brand text-white">
      <div className="mx-auto flex max-w-site items-center gap-3 px-4 py-2">
        <span className="shrink-0 rounded bg-black/20 px-2 py-0.5 text-xs font-extrabold uppercase tracking-wider">
          Breaking
        </span>
        <div className="relative flex-1 overflow-hidden">
          <div className="flex w-max animate-ticker gap-8 whitespace-nowrap">
            {items.map((a, i) => (
              <Link
                key={`${a.id}-${i}`}
                href={`/article/${a.slug}`}
                className="text-sm font-medium hover:underline"
              >
                <span className="mr-2 text-white/60">•</span>
                {a.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
