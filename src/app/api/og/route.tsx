import { ImageResponse } from "next/og";
import { type NextRequest } from "next/server";

export const runtime = "edge";

const CATEGORY_ICONS: Record<string, string> = {
  PKW: "🚗",
  Motorrad: "🏍️",
  LKW: "🚛",
  Bus: "🚌",
  Boot: "⚓",
  Drohne: "🛸",
  Traktor: "🚜",
  Seminar: "📋",
  Qualifikation: "📜",
  Sonstiges: "📄",
};

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const title = searchParams.get("title") || "BA Fahrschule";
  const subtitle = searchParams.get("subtitle") || "";
  const type = searchParams.get("type") || "default";
  const category = searchParams.get("category") || "";

  const icon = CATEGORY_ICONS[category] || "";

  // Color schemes per type
  const gradients: Record<string, string> = {
    default: "linear-gradient(135deg, #1a2c4d 0%, #32508f 50%, #5fa69b 100%)",
    course: "linear-gradient(135deg, #122037 0%, #32508f 60%, #5b7ac3 100%)",
    location: "linear-gradient(135deg, #0f1e1c 0%, #3d6e67 50%, #5fa69b 100%)",
    faq: "linear-gradient(135deg, #1a2c4d 0%, #223863 60%, #5fa69b 100%)",
    team: "linear-gradient(135deg, #1a2c4d 0%, #2a4479 50%, #5fa69b 100%)",
  };

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 80px",
          background: gradients[type] || gradients.default,
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Top: branding */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              background: "rgba(255,255,255,0.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 900,
              color: "#ffffff",
            }}
          >
            BA
          </div>
          <div
            style={{
              fontSize: "22px",
              fontWeight: 600,
              color: "rgba(255,255,255,0.7)",
            }}
          >
            BA Fahrschule
          </div>
        </div>

        {/* Center: title + subtitle */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "20px",
            }}
          >
            {icon && (
              <span style={{ fontSize: "56px" }}>{icon}</span>
            )}
            <div
              style={{
                fontSize: title.length > 30 ? "48px" : "56px",
                fontWeight: 900,
                color: "#ffffff",
                letterSpacing: "-2px",
                lineHeight: 1.1,
              }}
            >
              {title}
            </div>
          </div>
          {subtitle && (
            <div
              style={{
                fontSize: "26px",
                fontWeight: 500,
                color: "rgba(255,255,255,0.8)",
                lineHeight: 1.4,
                maxWidth: "800px",
              }}
            >
              {subtitle.length > 120
                ? subtitle.slice(0, 120) + "..."
                : subtitle}
            </div>
          )}
        </div>

        {/* Bottom: URL */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <div
            style={{
              fontSize: "18px",
              color: "rgba(255,255,255,0.5)",
            }}
          >
            ba-fahrschule.de
          </div>
          <div
            style={{
              display: "flex",
              gap: "8px",
              fontSize: "14px",
              color: "rgba(255,255,255,0.4)",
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
