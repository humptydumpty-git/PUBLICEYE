import Link from "next/link";
import Thumbnail from "./Thumbnail";
import CategoryBadge from "./CategoryBadge";
import RelativeTime from "./RelativeTime";
import { Article } from "@/lib/types";

export default function ArticleCard({
  article,
  variant = "vertical",
  className = "",
}: {
  article: Article;
  variant?: "vertical" | "horizontal";
  className?: string;
}) {
  if (variant === "horizontal") {
    return (
      <Link
        href={`/article/${article.slug}`}
        className={`group flex min-h-11 gap-3 sm:gap-4 ${className}`}
      >
        <Thumbnail
          seed={article.imageSeed}
          category={article.category}
          youtubeId={article.youtubeId}
          image={article.image}
          imageAlt={article.imageAlt}
          sizes="(max-width: 640px) 112px, 160px"
          rounded="rounded-lg"
          className="w-28 shrink-0 sm:w-40"
        />
        <div className="min-w-0 self-center">
          <CategoryBadge category={article.category} />
          <h3 className="mt-1.5 line-clamp-2 text-base font-bold leading-snug text-ink group-hover:text-brand sm:text-lg">
            {article.title}
          </h3>
          <p className="mt-1 text-xs text-ink/50">
            <RelativeTime date={article.date} /> · {article.readMinutes} min read
          </p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/article/${article.slug}`}
      className={`group flex flex-col overflow-hidden rounded-xl bg-white shadow-card transition-shadow hover:shadow-lift ${className}`}
    >
      <div className="relative">
        <Thumbnail
          seed={article.imageSeed}
          category={article.category}
          youtubeId={article.youtubeId}
          image={article.image}
          imageAlt={article.imageAlt}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
          rounded="rounded-none"
        />
        <div className="absolute left-3 top-3">
          <CategoryBadge category={article.category} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="line-clamp-2 text-base font-extrabold leading-snug text-ink group-hover:text-brand sm:text-lg">
          {article.title}
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-ink/60">
          {article.excerpt}
        </p>
        <div className="mt-3 flex items-center justify-between text-xs text-ink/50">
          <span>
            <RelativeTime date={article.date} />
          </span>
          <span className="flex items-center gap-3">
            <span className="flex items-center gap-1">♥ {article.likes}</span>
            <span className="flex items-center gap-1">
              💬 {article.comments.length}
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}
