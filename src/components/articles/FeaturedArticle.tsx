import Link from "next/link";
import { CategoryBadge } from "./CategoryBadge";
import { formatSolDate, timeAgo } from "@/lib/utils";
import type { articles } from "@/lib/db/schema";

type Article = typeof articles.$inferSelect;

export function FeaturedArticle({ article }: { article: Article }) {
  return (
    <article className="group relative bg-mars-card border border-mars-border rounded-lg overflow-hidden hover:border-mars-red/40 transition-all duration-200">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-mars-red/10 to-transparent pointer-events-none" />

      <Link href={`/article/${article.slug}`} className="block p-6 sm:p-8">
        <div className="flex items-center gap-2 mb-4">
          <span className="px-2 py-0.5 bg-mars-red text-white text-xs font-bold uppercase tracking-wider rounded">
            Featured Dispatch
          </span>
          <CategoryBadge category={article.category} linked={false} />
        </div>

        <h2 className="font-headline text-2xl sm:text-3xl lg:text-4xl text-mars-dust font-bold leading-tight mb-3 group-hover:text-mars-gold transition-colors">
          {article.title}
        </h2>

        {article.subtitle && (
          <p className="text-mars-gold text-base sm:text-lg mb-4 italic">
            {article.subtitle}
          </p>
        )}

        <p className="text-mars-muted text-sm sm:text-base leading-relaxed mb-4 max-w-2xl">
          {article.excerpt}
        </p>

        {article.martianCommentary && (
          <blockquote className="border-l-2 border-mars-red pl-4 mb-4">
            <p className="text-mars-gold text-sm italic">
              &ldquo;{article.martianCommentary}&rdquo;
            </p>
            <cite className="text-mars-muted text-xs not-italic">— Zyx-47</cite>
          </blockquote>
        )}

        <div className="flex items-center gap-4 text-xs text-mars-muted font-mono">
          <span>{formatSolDate(new Date(article.createdAt))}</span>
          <span>{timeAgo(article.createdAt)}</span>
          <span>via {article.sourceName}</span>
        </div>
      </Link>
    </article>
  );
}
