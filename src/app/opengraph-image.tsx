import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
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
          alignItems: "center",
          padding: "60px",
        }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            background: "#E8572A",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 24,
          }}
        >
          <span style={{ color: "white", fontSize: 40, fontWeight: 700 }}>M</span>
        </div>
        <div
          style={{
            color: "#F5E6D3",
            fontSize: 64,
            fontWeight: 700,
            textAlign: "center",
            letterSpacing: "-0.02em",
          }}
        >
          THE DAILY MARS
        </div>
        <div
          style={{
            color: "#A89282",
            fontSize: 24,
            marginTop: 16,
            textAlign: "center",
          }}
        >
          Earth News for Bewildered Martians
        </div>
        <div
          style={{
            color: "#F4A261",
            fontSize: 18,
            marginTop: 24,
            fontStyle: "italic",
          }}
        >
          Dispatches from Olympus Mons • Updated Daily
        </div>
      </div>
    ),
    { ...size }
  );
}
