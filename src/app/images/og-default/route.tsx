import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #1a2c4d 0%, #32508f 50%, #5fa69b 100%)",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "24px",
          }}
        >
          <div
            style={{
              fontSize: "72px",
              fontWeight: 900,
              color: "#ffffff",
              letterSpacing: "-2px",
            }}
          >
            BA Fahrschule
          </div>
          <div
            style={{
              fontSize: "28px",
              fontWeight: 500,
              color: "rgba(255, 255, 255, 0.85)",
            }}
          >
            Deine Fahrschule in Thüringen
          </div>
          <div
            style={{
              marginTop: "16px",
              display: "flex",
              gap: "12px",
              fontSize: "18px",
              color: "rgba(255, 255, 255, 0.6)",
            }}
          >
            <span>Erfurt</span>
            <span>•</span>
            <span>Artern</span>
            <span>•</span>
            <span>Sömmerda</span>
            <span>•</span>
            <span>Bad Frankenhausen</span>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
