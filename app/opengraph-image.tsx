import { ImageResponse } from "next/og";

export const alt = "AI Wrapper | Build it premium. Make it famous.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#11110f",
        color: "#f4f1ea",
        padding: 72,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", fontSize: 30 }}>
        <div
          style={{
            width: 16,
            height: 16,
            borderRadius: 16,
            background: "#e8491d",
            marginRight: 16,
          }}
        />
        AI Wrapper
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 112,
          lineHeight: 1.02,
          letterSpacing: -4,
        }}
      >
        <div style={{ display: "flex" }}>Build it premium.</div>
        <div style={{ display: "flex" }}>
          Make it&nbsp;<span style={{ color: "#e8491d" }}>famous.</span>
        </div>
      </div>
      <div style={{ display: "flex", fontSize: 26, color: "#a5a299" }}>
        Websites · Apps · E-commerce · Viral content · SEO, AEO &amp; GEO
      </div>
    </div>,
    size,
  );
}
