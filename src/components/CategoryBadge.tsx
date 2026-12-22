import Link from "next/link";
import { getCategory } from "@/lib/data";
import { CategorySlug } from "@/lib/types";

export default function CategoryBadge({
  category,
  // Badges almost always render inside a card's <Link>; a nested <a>
  // inside an <a> is invalid HTML and breaks tap handling, so default
  // to a plain span and only link when explicitly standalone.
  asLink = false,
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
