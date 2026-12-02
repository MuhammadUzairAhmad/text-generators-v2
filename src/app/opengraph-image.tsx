import { ImageResponse } from "next/og";

export const alt = "TextGenerators.online — Free Online Text & Typography Tools";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#fdfcf9",
          color: "#111522",
          border: "1px solid #e8e8df",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 14,
                backgroundColor: "#304718",
                color: "#fdfcf9",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 34,
                fontWeight: 800,
              }}
            >
              T.
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <div style={{ display: "flex", fontSize: 32, fontWeight: 800 }}>
                <span>TextGenerators</span>
                <span style={{ color: "#304718" }}>.online</span>
              </div>
              <div
                style={{
                  fontSize: 12,
                  letterSpacing: 3,
                  color: "#666974",
                }}
              >
                TEXT TOOLS FOR EVERY NEED
              </div>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 20px",
              borderRadius: 999,
              backgroundColor: "#e8efd9",
              color: "#304718",
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            7 Languages · Browser-First
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 78, fontWeight: 700, lineHeight: 1.05 }}>
            Good words.
          </div>
          <div
            style={{
              fontSize: 72,
              fontStyle: "italic",
              color: "#304718",
              lineHeight: 1.05,
            }}
          >
            Carefully styled.
          </div>
          <div
            style={{
              marginTop: 12,
              fontSize: 28,
              color: "#666974",
              maxWidth: 920,
              lineHeight: 1.4,
            }}
          >
            Free Unicode text styles, glitch effects, and handwritten signatures
            — launching soon across EN, NL, ES, FR, RU, ZH & AR.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #e8e8df",
            paddingTop: 24,
            fontSize: 22,
            color: "#666974",
          }}
        >
          <span>100% browser-first privacy · Zero text tracking</span>
          <span style={{ color: "#304718", fontWeight: 600 }}>
            https://textgenerators.online
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
