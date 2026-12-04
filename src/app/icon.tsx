import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#090B0F",
          color: "#F5F7FA",
          fontSize: 34,
          fontWeight: 800,
          letterSpacing: -2,
          borderRadius: 14,
          border: "2px solid #1c2230",
        }}
      >
        DS<span style={{ color: "#899BFF" }}>.</span>
      </div>
    ),
    size,
  );
}
