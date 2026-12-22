import Link from "next/link";
import { SITE } from "@/lib/data";

type Size = "leaderboard" | "rectangle" | "inline";

const DIMS: Record<Size, string> = {
  // Shorter on phones so an ad never crowds out the story itself.
  leaderboard: "h-[90px] sm:h-[120px]",
  rectangle: "h-[200px] sm:h-[250px]",
  inline: "h-[100px] sm:h-[120px]",
};

/**
 * Prototype ad placeholder. Clearly labelled as advertising and links to the
 * rate card. Swap the inner content for a real ad tag (direct-sold / Google
 * Ad Manager) in production — P7 of the CDR assessment.
 */
export default function AdSlot({
  size = "rectangle",
  label = "Advertisement",
}: {
  size?: Size;
  label?: string;
}) {
  return (
    <div className="my-6 sm:my-8" role="complementary" aria-label={label}>
      <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-ink/40">
        {label}
      </p>
      <Link
        href="/advertise"
        className={`flex ${DIMS[size]} w-full items-center justify-center rounded-xl border border-dashed border-black/15 bg-mist/60 text-center transition-colors hover:border-brand/40 hover:bg-mist`}
      >
        <span className="px-4">
          <span className="block text-sm font-bold text-ink/50">
            Your brand here
          </span>
          <span className="mt-1 block text-xs text-ink/40">
            Advertise with {SITE.name} →
          </span>
        </span>
      </Link>
    </div>
  );
}
