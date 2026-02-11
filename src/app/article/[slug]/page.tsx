import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getArticleBySlug, getRelatedArticles, getAllArticleSlugs } from "@/lib/db/queries";
import { CategoryBadge } from "@/components/articles/CategoryBadge";
import { ArticleBody } from "@/components/articles/ArticleBody";
import { ArticleGrid } from "@/components/articles/ArticleGrid";
import { formatSolDate, timeAgo } from "@/lib/utils";

export const revalidate = 3600;

export async function generateStaticParams() {
  try {
    const slugs = await getAllArticleSlugs();
    return slugs.map((s) => ({ slug: s.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Dispatch Not Found" };

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.createdAt,
      authors: ["Zyx-47"],
      section: article.category,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = await getRelatedArticles(article.category, article.slug);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Article Header */}
      <header className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <CategoryBadge category={article.category} />
        </div>

        <h1 className="font-headline text-3xl sm:text-4xl lg:text-5xl text-mars-dust font-bold leading-tight mb-3">
          {article.title}
        </h1>

        {article.subtitle && (
          <p className="text-mars-gold text-lg sm:text-xl italic mb-4">
            {article.subtitle}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-4 text-sm text-mars-muted font-mono border-b border-mars-border pb-4">
          <span>{formatSolDate(new Date(article.createdAt))}</span>
          <span>{timeAgo(article.createdAt)}</span>
          <span>By Zyx-47</span>
          <span>Source: {article.sourceName}</span>
        </div>
      </header>

      {/* Article Body */}
      <ArticleBody content={article.body} />

      {/* Martian Commentary Sign-off */}
      {article.martianCommentary && (
        <div className="mt-10 p-6 bg-mars-card border border-mars-border rounded-lg">
          <p className="text-mars-gold text-xs uppercase tracking-wider font-semibold mb-2">
            Zyx-47&apos;s Final Observation
          </p>
          <blockquote className="border-l-2 border-mars-red pl-4">
            <p className="text-mars-dust text-lg italic">
              &ldquo;{article.martianCommentary}&rdquo;
            </p>
          </blockquote>
        </div>
      )}

      {/* Source Attribution */}
      <div className="mt-8 p-4 bg-mars-surface border border-mars-border rounded-lg text-sm text-mars-muted">
        <p>
          This dispatch was inspired by a report from{" "}
          <span className="text-mars-dust">{article.sourceName}</span>:{" "}
          <span className="text-mars-dust italic">&ldquo;{article.sourceTitle}&rdquo;</span>
        </p>
        <p className="mt-1 text-xs">
          All content is satirical and AI-generated. Original reporting belongs to the source.
        </p>
      </div>

      {/* Related Articles */}
      {related.length > 0 && (
        <div className="mt-12">
          <ArticleGrid articles={related} title="Related Dispatches" />
        </div>
      )}
    </div>
  );
}
