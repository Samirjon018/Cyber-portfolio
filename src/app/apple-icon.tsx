import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #050811 0%, #0f172a 100%)",
          borderRadius: "38px",
          border: "4px solid #22d3ee",
          color: "#22d3ee",
          fontSize: 84,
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