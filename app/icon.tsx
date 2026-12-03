import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 48, height: 48 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 48,
          height: 48,
          background: "#050b16",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "6px",
          fontFamily: "monospace",
        }}
      >
        <span
          style={{
            fontSize: "30px",
            fontWeight: 700,
            color: "#22d3ee",
            letterSpacing: "-0.04em",
          }}
        >
          G
        </span>
      </div>
    ),
    { ...size }
  );
}
