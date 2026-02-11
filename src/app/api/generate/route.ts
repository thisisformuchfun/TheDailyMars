import { NextRequest, NextResponse } from "next/server";
import { runPipeline } from "@/lib/pipeline";
import { revalidatePath } from "next/cache";

export const maxDuration = 60;

export async function POST(request: NextRequest) {
  const apiKey = request.headers.get("x-api-key");
  if (apiKey !== process.env.ADMIN_API_KEY) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => ({}));
  const maxArticles = body.maxArticles ?? 3;

  try {
    const result = await runPipeline({ maxArticles });
    revalidatePath("/");
    return NextResponse.json({ success: true, ...result });
  } catch (error) {
    console.error("Generate pipeline error:", error);
    return NextResponse.json(
      { success: false, error: String(error) },
      { status: 500 }
    );
  }
}
