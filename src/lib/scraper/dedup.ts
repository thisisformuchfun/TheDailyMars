import { getExistingUrls } from "@/lib/db/queries";
import type { RawNewsItem } from "@/types";

export async function filterNewItems(items: RawNewsItem[]): Promise<RawNewsItem[]> {
  if (items.length === 0) return [];

  // Normalize URLs: remove tracking params, trailing slashes
  const normalized = items.map((item) => ({
    ...item,
    sourceUrl: normalizeUrl(item.sourceUrl),
  }));

  // Deduplicate within the batch itself
  const seen = new Set<string>();
  const unique = normalized.filter((item) => {
    if (seen.has(item.sourceUrl)) return false;
    seen.add(item.sourceUrl);
    return true;
  });

  // Check against existing URLs in database
  const urls = unique.map((i) => i.sourceUrl);
  const existingUrls = await getExistingUrls(urls);

  return unique.filter((item) => !existingUrls.has(item.sourceUrl));
}

function normalizeUrl(url: string): string {
  try {
    const parsed = new URL(url);
    // Remove common tracking parameters
    const trackingParams = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
    trackingParams.forEach((p) => parsed.searchParams.delete(p));
    // Remove trailing slash
    let normalized = parsed.toString();
    if (normalized.endsWith("/")) {
      normalized = normalized.slice(0, -1);
    }
    return normalized;
  } catch {
    return url;
  }
}
