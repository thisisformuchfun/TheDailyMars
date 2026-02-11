import { db } from "./index";
import { articles, scrapedItems } from "./schema";
import { desc, eq, inArray, and } from "drizzle-orm";

// === Article Queries ===

export async function getLatestArticles(limit = 20, offset = 0) {
  return db
    .select()
    .from(articles)
    .where(eq(articles.status, "published"))
    .orderBy(desc(articles.createdAt))
    .limit(limit)
    .offset(offset);
}

export async function getArticleBySlug(slug: string) {
  const results = await db
    .select()
    .from(articles)
    .where(eq(articles.slug, slug))
    .limit(1);
  return results[0] ?? null;
}

export async function getArticlesByCategory(category: string, limit = 20) {
  return db
    .select()
    .from(articles)
    .where(and(eq(articles.category, category), eq(articles.status, "published")))
    .orderBy(desc(articles.createdAt))
    .limit(limit);
}

export async function getAllArticleSlugs() {
  return db
    .select({ slug: articles.slug, updatedAt: articles.updatedAt })
    .from(articles)
    .where(eq(articles.status, "published"))
    .orderBy(desc(articles.createdAt));
}

export async function getRelatedArticles(category: string, excludeSlug: string, limit = 3) {
  return db
    .select()
    .from(articles)
    .where(and(eq(articles.category, category), eq(articles.status, "published")))
    .orderBy(desc(articles.createdAt))
    .limit(limit + 1)
    .then((rows) => rows.filter((r) => r.slug !== excludeSlug).slice(0, limit));
}

export async function storeArticle(article: typeof articles.$inferInsert) {
  return db.insert(articles).values(article).onConflictDoNothing();
}

export async function getArticleCount() {
  const result = await db
    .select({ slug: articles.slug })
    .from(articles)
    .where(eq(articles.status, "published"));
  return result.length;
}

// === Scraped Items Queries ===

export async function storeRawItems(items: (typeof scrapedItems.$inferInsert)[]) {
  if (items.length === 0) return;
  return db.insert(scrapedItems).values(items).onConflictDoNothing();
}

export async function getPendingItems(limit = 5) {
  return db
    .select()
    .from(scrapedItems)
    .where(eq(scrapedItems.processed, 0))
    .orderBy(desc(scrapedItems.publishedAt))
    .limit(limit);
}

export async function markProcessed(id: number, status: number) {
  return db
    .update(scrapedItems)
    .set({ processed: status })
    .where(eq(scrapedItems.id, id));
}

export async function getExistingUrls(urls: string[]) {
  if (urls.length === 0) return new Set<string>();
  const existing = await db
    .select({ sourceUrl: scrapedItems.sourceUrl })
    .from(scrapedItems)
    .where(inArray(scrapedItems.sourceUrl, urls));
  return new Set(existing.map((e) => e.sourceUrl));
}
