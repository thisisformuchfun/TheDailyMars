import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getArticlesByCategory } from "@/lib/db/queries";
import { ArticleGrid } from "@/components/articles/ArticleGrid";
import { CATEGORIES } from "@/types";

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const label = category.charAt(0).toUpperCase() + category.slice(1);
  return {
    title: `${label} — Earth Dispatches`,
    description: `The latest ${category} news from Earth, as observed by bewildered Martian anthropologist Zyx-47.`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;

  if (!CATEGORIES.includes(category as (typeof CATEGORIES)[number])) {
    notFound();
  }

  const articles = await getArticlesByCategory(category, 40);
  const label = category.charAt(0).toUpperCase() + category.slice(1);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Category Header */}
      <div className="mb-8">
        <h1 className="font-headline text-3xl sm:text-4xl text-mars-dust font-bold mb-2">
          {label} Dispatches
        </h1>
        <p className="text-mars-muted text-sm">
          All observed {category} activity from the wet planet
        </p>
      </div>

      <ArticleGrid articles={articles} />
    </div>
  );
}
