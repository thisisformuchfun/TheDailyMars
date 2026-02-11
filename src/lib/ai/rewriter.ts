import { chatCompletion } from "./openrouter";
import { MARTIAN_SYSTEM_PROMPT, buildUserPrompt } from "./prompts";
import { generateSlug } from "@/lib/utils";
import type { MartianArticle } from "@/types";

interface ScrapedItem {
  id: number;
  sourceUrl: string;
  sourceTitle: string;
  sourceDescription: string | null;
  sourceName: string;
  publishedAt: string | null;
}

export async function rewriteArticle(
  item: ScrapedItem,
  options?: { model?: string }
): Promise<{
  slug: string;
  sourceUrl: string;
  sourceTitle: string;
  sourceDescription: string | null;
  sourceName: string;
  sourcePublishedAt: string | null;
  title: string;
  subtitle: string | null;
  body: string;
  excerpt: string;
  category: string;
  martianCommentary: string | null;
  status: string;
  model: string | null;
  createdAt: string;
  updatedAt: string;
}> {
  const userPrompt = buildUserPrompt({
    sourceTitle: item.sourceTitle,
    sourceDescription: item.sourceDescription ?? "",
    sourceName: item.sourceName,
  });

  const model = options?.model ?? process.env.OPENROUTER_MODEL ?? "anthropic/claude-3.5-haiku";
  const rawResponse = await chatCompletion(MARTIAN_SYSTEM_PROMPT, userPrompt, {
    model,
  });

  const parsed = parseAIResponse(rawResponse);
  const now = new Date().toISOString();

  return {
    slug: generateSlug(parsed.title),
    sourceUrl: item.sourceUrl,
    sourceTitle: item.sourceTitle,
    sourceDescription: item.sourceDescription,
    sourceName: item.sourceName,
    sourcePublishedAt: item.publishedAt,
    title: parsed.title,
    subtitle: parsed.subtitle || null,
    body: parsed.body,
    excerpt: parsed.excerpt,
    category: parsed.category,
    martianCommentary: parsed.martianCommentary || null,
    status: "published",
    model,
    createdAt: now,
    updatedAt: now,
  };
}

function parseAIResponse(raw: string): MartianArticle {
  // Try to parse directly
  try {
    const parsed = JSON.parse(raw);
    return validateArticle(parsed);
  } catch {
    // Try to extract JSON from markdown code blocks
    const jsonMatch = raw.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[1]);
      return validateArticle(parsed);
    }
    throw new Error(`Failed to parse AI response as JSON: ${raw.slice(0, 200)}`);
  }
}

function validateArticle(obj: Record<string, unknown>): MartianArticle {
  const required = ["title", "body", "excerpt", "category"];
  for (const field of required) {
    if (!obj[field] || typeof obj[field] !== "string") {
      throw new Error(`Missing or invalid field: ${field}`);
    }
  }

  return {
    title: (obj.title as string).slice(0, 200),
    subtitle: (obj.subtitle as string) ?? "",
    body: obj.body as string,
    excerpt: (obj.excerpt as string).slice(0, 300),
    category: (obj.category as string).toLowerCase(),
    martianCommentary: (obj.martianCommentary as string) ?? "",
  };
}
