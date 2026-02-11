import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const articles = sqliteTable("articles", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),

  // Original source data
  sourceUrl: text("source_url").notNull().unique(),
  sourceTitle: text("source_title").notNull(),
  sourceDescription: text("source_description"),
  sourceName: text("source_name").notNull(),
  sourcePublishedAt: text("source_published_at"),

  // Martian rewrite
  title: text("title").notNull(),
  subtitle: text("subtitle"),
  body: text("body").notNull(),
  excerpt: text("excerpt").notNull(),
  category: text("category").notNull(),
  martianCommentary: text("martian_commentary"),

  // Metadata
  status: text("status").notNull().default("published"),
  model: text("model"),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

export const scrapedItems = sqliteTable("scraped_items", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  sourceUrl: text("source_url").notNull().unique(),
  sourceTitle: text("source_title").notNull(),
  sourceDescription: text("source_description"),
  sourceName: text("source_name").notNull(),
  publishedAt: text("published_at"),
  processed: integer("processed").notNull().default(0),
  createdAt: text("created_at").notNull(),
});
