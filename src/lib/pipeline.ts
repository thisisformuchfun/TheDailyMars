import { scrapeAllFeeds } from "./scraper/rss";
import { filterNewItems } from "./scraper/dedup";
import { rewriteArticle } from "./ai/rewriter";
import {
  storeRawItems,
  getPendingItems,
  storeArticle,
  markProcessed,
} from "./db/queries";

interface PipelineResult {
  scraped: number;
  newItems: number;
  rewritten: { success: boolean; title: string; error?: string }[];
}

export async function runPipeline(
  options: { maxArticles?: number } = {}
): Promise<PipelineResult> {
  const maxArticles = options.maxArticles ?? 5;

  // Step 1: Scrape RSS feeds
  console.log("[pipeline] Scraping feeds...");
  const rawItems = await scrapeAllFeeds();
  console.log(`[pipeline] Found ${rawItems.length} total items`);

  // Step 2: Filter out already-seen items
  const newItems = await filterNewItems(rawItems);
  console.log(`[pipeline] ${newItems.length} new items after dedup`);

  // Step 3: Store raw items in the queue
  if (newItems.length > 0) {
    const now = new Date().toISOString();
    await storeRawItems(
      newItems.map((item) => ({
        sourceUrl: item.sourceUrl,
        sourceTitle: item.sourceTitle,
        sourceDescription: item.sourceDescription,
        sourceName: item.sourceName,
        publishedAt: item.publishedAt,
        processed: 0,
        createdAt: now,
      }))
    );
  }

  // Step 4: Pick top N pending items to rewrite
  const pending = await getPendingItems(maxArticles);
  console.log(`[pipeline] ${pending.length} items to rewrite`);

  // Step 5: Rewrite each article
  const results: PipelineResult["rewritten"] = [];
  for (const item of pending) {
    try {
      console.log(`[pipeline] Rewriting: ${item.sourceTitle.slice(0, 60)}...`);
      const article = await rewriteArticle(item);
      await storeArticle(article);
      await markProcessed(item.id, 1);
      results.push({ success: true, title: article.title });
    } catch (error) {
      console.error(`[pipeline] Failed to rewrite: ${item.sourceTitle}`, error);
      await markProcessed(item.id, -1);
      results.push({
        success: false,
        title: item.sourceTitle,
        error: String(error),
      });
    }
  }

  console.log(
    `[pipeline] Done. ${results.filter((r) => r.success).length}/${results.length} articles created`
  );

  return {
    scraped: rawItems.length,
    newItems: newItems.length,
    rewritten: results,
  };
}
