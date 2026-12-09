import { ImageResponse } from "next/og";
import { site } from "@/data/site";

const size = { width: 1200, height: 630 };

/**
 * Default social sharing image (1200x630 PNG), prerendered at build time.
 * Referenced from page metadata only when `site.url` is configured, so no
 * localhost or placeholder image URL is ever published.
 */
export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background: "#142B43",
          color: "#FFFFFF",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 64, height: 2, background: "#C8A468" }} />
          <div style={{ fontSize: 24, letterSpacing: 6, color: "#C8A468", textTransform: "uppercase" }}>
            Advocate
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, lineHeight: 1.05 }}>{site.shortName}</div>
          <div style={{ marginTop: 28, fontSize: 32, color: "rgba(255,255,255,0.75)" }}>
            Legal advice and representation
          </div>
        </div>
        <div style={{ width: "100%", height: 2, background: "rgba(200,164,104,0.5)" }} />
      </div>
    ),
    size,
  );
}
