import Link from "next/link";
import { getCategory } from "@/lib/data";
import { CategorySlug } from "@/lib/types";

export default function CategoryBadge({
  category,
  asLink = true,
  className = "",
}: {
  category: CategorySlug;
  asLink?: boolean;
  className?: string;
}) {
  const cat = getCategory(category);
  const badge = (
    <span
      className={`inline-block bg-brand px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-white ${className}`}
    >
      {cat.name}
    </span>
  );
  if (!asLink) return badge;
  return (
    <Link href={`/category/${cat.slug}`} className="hover:opacity-90">
      {badge}
    </Link>
  );
}
