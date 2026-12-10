import { ImageResponse } from "next/og";

export const alt = "Samirjon Abdurakhimov — Cyber Portfolio v2";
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
          padding: "56px 64px",
          background:
            "radial-gradient(circle at 80% 20%, rgba(168, 85, 247, 0.24), transparent 45%), radial-gradient(circle at 20% 80%, rgba(34, 211, 238, 0.22), transparent 50%), #050811",
          color: "#f8fafc",
          fontFamily: "sans-serif",
          border: "2px solid rgba(34, 211, 238, 0.35)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 18px",
              borderRadius: "999px",
              border: "1px solid rgba(34, 211, 238, 0.45)",
              background: "rgba(34, 211, 238, 0.1)",
              color: "#67e8f9",
              fontSize: "20px",
              fontFamily: "monospace",
              letterSpacing: "2px",
            }}
          >
            <span>SAMIRJON // OS v2.0</span>
          </div>

          <div
            style={{
              fontSize: "20px",
              fontFamily: "monospace",
              color: "#94a3b8",
            }}
          >
            @Samirjon018
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-1.5px",
              color: "#ffffff",
            }}
          >
            Samirjon Abdurakhimov
          </div>

          <div
            style={{
              fontSize: "34px",
              fontWeight: 700,
              color: "#22d3ee",
            }}
          >
            Full-Stack &amp; Creative Developer
          </div>

          <div
            style={{
              fontSize: "24px",
              color: "#cbd5e1",
              maxWidth: "920px",
              lineHeight: 1.4,
            }}
          >
            Interactive GSAP Lab • Live Project Preview • GitHub Telemetry
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "14px",
            fontSize: "18px",
            fontFamily: "monospace",
            color: "#e2e8f0",
          }}
        >
          <span
            style={{
              padding: "8px 16px",
              borderRadius: "10px",
              background: "rgba(15, 23, 42, 0.9)",
              border: "1px solid rgba(255, 255, 255, 0.14)",
            }}
          >
            Next.js 16
          </span>
          <span
            style={{
              padding: "8px 16px",
              borderRadius: "10px",
              background: "rgba(15, 23, 42, 0.9)",
              border: "1px solid rgba(255, 255, 255, 0.14)",
            }}
          >
            TypeScript
          </span>
          <span
            style={{
              padding: "8px 16px",
              borderRadius: "10px",
              background: "rgba(15, 23, 42, 0.9)",
              border: "1px solid rgba(255, 255, 255, 0.14)",
            }}
          >
            GSAP
          </span>
          <span
            style={{
              padding: "8px 16px",
              borderRadius: "10px",
              background: "rgba(15, 23, 42, 0.9)",
              border: "1px solid rgba(255, 255, 255, 0.14)",
            }}
          >
            Python &amp; FastAPI
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}