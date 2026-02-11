export interface RawNewsItem {
  sourceUrl: string;
  sourceTitle: string;
  sourceDescription: string;
  sourceName: string;
  publishedAt: string | null;
}

export interface MartianArticle {
  title: string;
  subtitle: string;
  body: string;
  excerpt: string;
  category: string;
  martianCommentary: string;
}

export type ArticleStatus = "draft" | "published" | "failed";

export type Category =
  | "politics"
  | "science"
  | "technology"
  | "conflict"
  | "environment"
  | "culture"
  | "sports"
  | "business"
  | "health"
  | "oddities";

export const CATEGORIES: Category[] = [
  "politics",
  "science",
  "technology",
  "conflict",
  "environment",
  "culture",
  "sports",
  "business",
  "health",
  "oddities",
];
