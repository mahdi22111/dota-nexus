import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Dota Nexus, Dota 2 analytics";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90,
        background: "linear-gradient(135deg, #0b0d12 45%, #3a1018)", color: "#eef0f6" }}>
        <div style={{ width: 120, height: 10, background: "#e5484d", marginBottom: 40 }} />
        <div style={{ fontSize: 110, fontWeight: 700 }}>Dota Nexus</div>
        <div style={{ fontSize: 44, color: "#969db0", marginTop: 20 }}>Meta, heroes, drafts and match analysis for Dota 2</div>
        <div style={{ fontSize: 34, color: "#e8b85c", marginTop: 60 }}>dota.madzi.shop</div>
      </div>
    ),
    size,
  );
}
