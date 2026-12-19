import { ImageResponse } from "next/og";

export const alt = "LaunchPad - Accelerate your growth";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80,
        background: "linear-gradient(135deg,#071d44 0%,#0b4a9e 100%)", color: "#fff" }}>
        <div style={{ fontSize: 34, fontWeight: 700, color: "#7fe0cf", display: "flex" }}>LaunchPad</div>
        <div style={{ fontSize: 120, fontWeight: 800, lineHeight: 1, marginTop: 20, display: "flex", textTransform: "uppercase" }}>
          Accelerate your growth
        </div>
        <div style={{ fontSize: 36, marginTop: 36, color: "#cfe0fa", display: "flex" }}>Join the waitlist for early access</div>
      </div>
    ),
    size,
  );
}
