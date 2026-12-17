import { ImageResponse } from "next/og";

export const alt = "Angkor UI - Bilingual Khmer/English React Component Library";
export const size = {
  width: 1200,
  height: 630,
};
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
          background: "linear-gradient(135deg, #09090b 0%, #18181b 60%, #451a03 100%)",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #f59e0b, #d97706)",
              color: "#09090b",
              fontSize: 44,
              fontWeight: 900,
            }}
          >
            A
          </div>
          <div style={{ display: "flex", fontSize: 38, fontWeight: 800, letterSpacing: "-0.02em" }}>
            Angkor UI
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 1.1, letterSpacing: "-0.03em" }}>
            Bilingual Khmer &amp; English React Components
          </div>
          <div style={{ fontSize: 28, color: "#a1a1aa", lineHeight: 1.4 }}>
            13 accessible components · Khmer Date Picker · 5 heritage themes · Login, Register &amp; Dashboard templates
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 24, color: "#f59e0b", fontWeight: 700 }}>
          <span>angkor-ui.toolskh.com</span>
          <span style={{ color: "#a1a1aa", fontWeight: 500 }}>npx angkor-ui@latest init</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
