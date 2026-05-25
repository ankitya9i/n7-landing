import { ImageResponse } from "next/og";

export const alt = "N7 — The new foundation of modern banking";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#000D12",
          display: "flex",
          flexDirection: "column",
          padding: 80,
          position: "relative",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -200,
            right: -200,
            width: 700,
            height: 700,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(0,180,253,0.45), rgba(0,58,206,0.1) 60%, transparent 80%)",
            filter: "blur(40px)",
          }}
        />
        <div
          style={{
            fontSize: 36,
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
          }}
        >
          N<span style={{ color: "#00B4FD" }}>7</span>
        </div>
        <div
          style={{
            marginTop: "auto",
            fontSize: 84,
            fontWeight: 500,
            lineHeight: 1.05,
            letterSpacing: -1,
            maxWidth: 900,
            display: "flex",
            flexWrap: "wrap",
            gap: 18,
          }}
        >
          <span>The new</span>
          <span
            style={{
              background:
                "linear-gradient(170deg,#00B4FD 0%,#003ACE 100%)",
              backgroundClip: "text",
              color: "transparent",
              display: "flex",
            }}
          >
            foundation
          </span>
          <span>of modern banking</span>
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 24,
            color: "rgba(255,255,255,0.6)",
            maxWidth: 700,
          }}
        >
          Cloud-native core, digital banking & open banking, out-of-the-box.
        </div>
      </div>
    ),
    { ...size }
  );
}
