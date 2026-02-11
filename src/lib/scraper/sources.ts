export interface FeedSource {
  name: string;
  url: string;
  category?: string;
}

export const RSS_FEEDS: FeedSource[] = [
  { name: "BBC World", url: "http://feeds.bbci.co.uk/news/world/rss.xml" },
  { name: "BBC Top", url: "http://feeds.bbci.co.uk/news/rss.xml" },
  { name: "NPR Top", url: "https://feeds.npr.org/1001/rss.xml" },
  { name: "NPR World", url: "https://feeds.npr.org/1004/rss.xml" },
  { name: "Google News", url: "https://news.google.com/rss" },
  { name: "Reuters World", url: "https://www.reutersagency.com/feed/?best-topics=world" },
  { name: "BBC Science", url: "http://feeds.bbci.co.uk/news/science_and_environment/rss.xml", category: "science" },
  { name: "BBC Tech", url: "http://feeds.bbci.co.uk/news/technology/rss.xml", category: "technology" },
  { name: "NPR Science", url: "https://feeds.npr.org/1007/rss.xml", category: "science" },
  { name: "BBC Sport", url: "http://feeds.bbci.co.uk/sport/rss.xml", category: "sports" },
];
