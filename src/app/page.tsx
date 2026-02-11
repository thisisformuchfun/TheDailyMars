import { getLatestArticles } from "@/lib/db/queries";
import { FeaturedArticle } from "@/components/articles/FeaturedArticle";
import { ArticleGrid } from "@/components/articles/ArticleGrid";

export const revalidate = 3600; // Revalidate every hour

export default async function HomePage() {
  const allArticles = await getLatestArticles(21);
  const featured = allArticles[0];
  const rest = allArticles.slice(1);

  if (allArticles.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center py-20">
          <div className="w-20 h-20 rounded-full bg-mars-red/20 flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">📡</span>
          </div>
          <h2 className="font-headline text-3xl text-mars-dust font-bold mb-4">
            Calibrating Long-Range Sensors...
          </h2>
          <p className="text-mars-muted text-lg max-w-md mx-auto mb-2">
            Our observation arrays are initializing. Earth dispatches will appear
            here once the first transmission cycle completes.
          </p>
          <p className="text-mars-muted text-sm font-mono">
            Status: Awaiting first data pipeline run
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Featured Story */}
      {featured && (
        <section className="mb-10">
          <FeaturedArticle article={featured} />
        </section>
      )}

      {/* Latest Dispatches */}
      {rest.length > 0 && (
        <ArticleGrid articles={rest} title="Latest Dispatches" />
      )}
    </div>
  );
}
