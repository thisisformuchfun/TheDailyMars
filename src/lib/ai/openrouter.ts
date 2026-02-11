const OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1";

export async function chatCompletion(
  systemPrompt: string,
  userMessage: string,
  options: { model?: string; temperature?: number; maxTokens?: number } = {}
): Promise<string> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error("OPENROUTER_API_KEY is not set");
  }

  const response = await fetch(`${OPENROUTER_BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL ?? "https://thedailymars.com",
      "X-Title": "The Daily Mars",
    },
    body: JSON.stringify({
      model: options.model ?? process.env.OPENROUTER_MODEL ?? "anthropic/claude-3.5-haiku",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userMessage },
      ],
      temperature: options.temperature ?? 0.85,
      max_tokens: options.maxTokens ?? 1500,
      response_format: { type: "json_object" },
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`OpenRouter error ${response.status}: ${text}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}
