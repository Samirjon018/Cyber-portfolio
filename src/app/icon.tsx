import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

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
          background: "#050811",
          borderRadius: "8px",
          border: "2px solid #22d3ee",
          color: "#22d3ee",
          fontSize: 18,
          fontWeight: 800,
          fontFamily: "monospace",
        }}
      >
        S
      </div>
    ),
    {
      ...size,
    }
  );
}