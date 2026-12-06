import { ImageResponse } from "next/og";
export const alt = "Vardyn Labs — Engineered for What’s Next";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#08090b",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: "75px",
          color: "#f5f5f7",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 32, letterSpacing: -2 }}>vardyn labs</div>
        <div
          style={{
            fontSize: 88,
            lineHeight: 1.08,
            letterSpacing: -5,
            marginTop: 70,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <span>We engineer</span>
          <span>
            what comes <span style={{ color: "#7795ff" }}>next.</span>
          </span>
        </div>
        <div
          style={{
            fontSize: 18,
            color: "#9499a5",
            marginTop: 45,
            letterSpacing: 3,
          }}
        >
          BUILD. AUTOMATE. GROW. SCALE.
        </div>
      </div>
    ),
    size,
  );
}
