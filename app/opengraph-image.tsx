import { ImageResponse } from "next/og";
import { personalInfo } from "@/data/portfolio";

export const runtime = "edge";
export const alt = `${personalInfo.name} — ${personalInfo.roles[0]}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#080808",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <span style={{ color: "#555555", fontSize: 14, letterSpacing: "0.3em", textTransform: "uppercase" }}>
            Portfolio
          </span>
          <span style={{ color: "#f59e0b", fontSize: 14, letterSpacing: "0.3em", textTransform: "uppercase" }}>
            {personalInfo.roles[0]}
          </span>
        </div>

        {/* Name */}
        <div>
          <p style={{ color: "#f59e0b", fontSize: 16, letterSpacing: "0.3em", textTransform: "uppercase", margin: "0 0 20px", fontWeight: 500 }}>
            {personalInfo.location}
          </p>
          <h1 style={{ color: "#f0ece4", fontSize: 112, fontWeight: 800, lineHeight: 0.88, margin: 0, letterSpacing: "-0.02em" }}>
            {personalInfo.firstName}
          </h1>
          <h1 style={{ color: "#f59e0b", fontSize: 112, fontWeight: 800, lineHeight: 0.88, margin: 0, letterSpacing: "-0.02em" }}>
            {personalInfo.lastName}
          </h1>
        </div>

        {/* Stats row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <span style={{ color: "#555555", fontSize: 14, letterSpacing: "0.15em" }}>
            {personalInfo.email}
          </span>
          <div style={{ display: "flex", gap: 40 }}>
            {personalInfo.stats.slice(0, 3).map((s) => (
              <div key={s.label} style={{ textAlign: "right" }}>
                <div style={{ color: "#f59e0b", fontSize: 28, fontWeight: 700 }}>{s.value}</div>
                <div style={{ color: "#555555", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
