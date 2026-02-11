import Parser from "rss-parser";
import { RSS_FEEDS } from "./sources";
import type { RawNewsItem } from "@/types";

const parser = new Parser({
  timeout: 10000,
  headers: {
    "User-Agent": "TheDailyMars/1.0 (thedailymars.com; news aggregator)",
  },
});

export async function scrapeAllFeeds(): Promise<RawNewsItem[]> {
  const results = await Promise.allSettled(
    RSS_FEEDS.map(async (feed) => {
      const parsed = await parser.parseURL(feed.url);
      return parsed.items.map((item) => ({
        sourceUrl: item.link ?? "",
        sourceTitle: item.title ?? "",
        sourceDescription: item.contentSnippet ?? item.content ?? "",
        sourceName: feed.name,
        publishedAt: item.isoDate ?? item.pubDate ?? null,
      }));
    })
  );

  return results
    .filter((r): r is PromiseFulfilledResult<RawNewsItem[]> => r.status === "fulfilled")
    .flatMap((r) => r.value)
    .filter((item) => item.sourceUrl && item.sourceTitle);
}

export async function scrapeSingleFeed(url: string, name: string): Promise<RawNewsItem[]> {
  const parsed = await parser.parseURL(url);
  return parsed.items
    .map((item) => ({
      sourceUrl: item.link ?? "",
      sourceTitle: item.title ?? "",
      sourceDescription: item.contentSnippet ?? item.content ?? "",
      sourceName: name,
      publishedAt: item.isoDate ?? item.pubDate ?? null,
    }))
    .filter((item) => item.sourceUrl && item.sourceTitle);
}
