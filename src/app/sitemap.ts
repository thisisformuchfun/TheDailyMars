import { MetadataRoute } from "next";
import { getAllArticleSlugs } from "@/lib/db/queries";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://thedailymars.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getAllArticleSlugs();

  const articleEntries = slugs.map((s) => ({
    url: `${SITE_URL}/article/${s.slug}`,
    lastModified: new Date(s.updatedAt),
    changeFrequency: "daily" as const,
    priority: 0.8,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 1,
    },
    {
      url: `${SITE_URL}/about`,
      changeFrequency: "monthly" as const,
      priority: 0.3,
    },
    ...articleEntries,
  ];
}
