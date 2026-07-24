import { ImageResponse } from "next/og";
import { siteConfig } from "@/content/site";

export const alt = `${siteConfig.name} — Full-Stack Product Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social share preview (LinkedIn, Slack, iMessage, etc.). */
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
          padding: 64,
          background: "#05070b",
          color: "#e8eef7",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            color: "#7ee0ff",
            fontSize: 22,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
          }}
        >
          Portfolio
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1,
            }}
          >
            {siteConfig.name}
          </div>
          <div style={{ fontSize: 32, color: "#8b9bb0", maxWidth: 900 }}>
            Full-Stack Product Engineer · React · React Native · Node.js
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "#8b9bb0",
            fontSize: 22,
          }}
        >
          <span>Pune, Maharashtra</span>
          <span style={{ color: "#7ee0ff" }}>rohitdolare.dev</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
