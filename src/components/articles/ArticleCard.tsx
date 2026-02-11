import Link from "next/link";
import { CategoryBadge } from "./CategoryBadge";
import { formatSolDate, timeAgo, truncate } from "@/lib/utils";
import type { articles } from "@/lib/db/schema";

type Article = typeof articles.$inferSelect;

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group bg-mars-card border border-mars-border rounded-lg overflow-hidden hover:border-mars-red/40 transition-all duration-200">
      <Link href={`/article/${article.slug}`} className="block p-5">
        <div className="flex items-center gap-2 mb-3">
          <CategoryBadge category={article.category} linked={false} />
          <span className="text-mars-muted text-xs font-mono">
            {timeAgo(article.createdAt)}
          </span>
        </div>

        <h3 className="font-headline text-lg sm:text-xl text-mars-dust font-bold leading-snug mb-2 group-hover:text-mars-gold transition-colors">
          {article.title}
        </h3>

        <p className="text-mars-muted text-sm leading-relaxed mb-3">
          {truncate(article.excerpt, 160)}
        </p>

        <div className="flex items-center justify-between text-xs text-mars-muted">
          <span className="font-mono">{formatSolDate(new Date(article.createdAt))}</span>
          <span>via {article.sourceName}</span>
        </div>
      </Link>
    </article>
  );
}
