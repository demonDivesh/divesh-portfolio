import { ImageResponse } from "next/og";
import { personal } from "@/data/personal";

export const alt = `${personal.name} | ${personal.shortTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#090B0F",
          color: "#F5F7FA",
        }}
      >
        <div style={{ display: "flex", fontSize: 56, fontWeight: 800, letterSpacing: -3 }}>
          DS<span style={{ color: "#899BFF" }}>.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -4, lineHeight: 1.02 }}>
            {personal.name}
          </div>
          <div style={{ marginTop: 20, fontSize: 36, color: "#A1AAB8" }}>
            Software Engineer · Backend &amp; Full-Stack
          </div>
        </div>
        <div style={{ display: "flex", gap: 14, fontSize: 24, color: "#899BFF" }}>
          <span>Python</span>
          <span style={{ color: "#4b5362" }}>/</span>
          <span>FastAPI</span>
          <span style={{ color: "#4b5362" }}>/</span>
          <span>Redis</span>
          <span style={{ color: "#4b5362" }}>/</span>
          <span>PostgreSQL</span>
          <span style={{ color: "#4b5362" }}>/</span>
          <span>Next.js</span>
        </div>
      </div>
    ),
    size,
  );
}
