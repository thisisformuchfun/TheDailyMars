import { ArticleCard } from "./ArticleCard";
import type { articles } from "@/lib/db/schema";

type Article = typeof articles.$inferSelect;

export function ArticleGrid({ articles, title }: { articles: Article[]; title?: string }) {
  if (articles.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-mars-muted text-lg font-mono">
          No dispatches detected in this sector.
        </p>
        <p className="text-mars-muted text-sm mt-2">
          Our sensors may be recalibrating. Check back soon.
        </p>
      </div>
    );
  }

  return (
    <section>
      {title && (
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-6 bg-mars-red rounded-full" />
          <h2 className="font-headline text-xl sm:text-2xl text-mars-dust font-bold">
            {title}
          </h2>
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </section>
  );
}
