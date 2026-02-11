import { ImageResponse } from "next/og";
import { getArticleBySlug } from "@/lib/db/queries";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #0F0A07 0%, #1A120D 50%, #3D2E23 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "60px",
        }}
      >
        <div
          style={{
            color: "#E8572A",
            fontSize: 24,
            fontWeight: 700,
            marginBottom: 16,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
          }}
        >
          THE DAILY MARS
        </div>
        <div
          style={{
            color: "#F5E6D3",
            fontSize: 52,
            fontWeight: 700,
            lineHeight: 1.2,
            maxWidth: "90%",
          }}
        >
          {article?.title ?? "Dispatch from Mars"}
        </div>
        <div
          style={{
            color: "#A89282",
            fontSize: 24,
            marginTop: 20,
            maxWidth: "80%",
          }}
        >
          {article?.excerpt ?? "Earth news for bewildered Martians"}
        </div>
        <div
          style={{
            color: "#F4A261",
            fontSize: 16,
            marginTop: 24,
            fontStyle: "italic",
          }}
        >
          By Zyx-47 • {article?.category ? article.category.toUpperCase() : "DISPATCH"}
        </div>
      </div>
    ),
    { ...size }
  );
}
