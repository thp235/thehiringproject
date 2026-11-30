import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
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
          background: "#0F1E45",
          color: "#FFFFFF",
          fontFamily: "Helvetica, Arial, sans-serif",
        }}
      >
        {/* Same mark as src/components/ui/logo.tsx (white variant). Satori
            (used to render this image) doesn't support SVG <text>, so the
            frame/arrow are SVG paths and the wordmark is an overlaid HTML
            block — same geometry, split across two render targets. */}
        <div style={{ position: "relative", width: 160, height: 160, display: "flex" }}>
          <svg width="160" height="160" viewBox="0 0 160 160" fill="none" style={{ position: "absolute" }}>
            <path
              d="M127 20H24V140H141V34"
              stroke="#FFFFFF"
              strokeWidth="6"
              strokeLinecap="square"
            />
            <path d="M121 39L155 7" stroke="#5B5BFF" strokeWidth="7.5" strokeLinecap="round" />
            <path
              d="M155 7V23M155 7H139"
              stroke="#5B5BFF"
              strokeWidth="7.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div
            style={{
              position: "absolute",
              left: 33,
              top: 36,
              display: "flex",
              flexDirection: "column",
              fontWeight: 800,
              fontSize: 22,
              lineHeight: 1.5,
            }}
          >
            <span style={{ display: "flex" }}>the</span>
            <span style={{ display: "flex" }}>hiring</span>
            <span style={{ display: "flex" }}>project</span>
          </div>
        </div>
        <div style={{ display: "flex", marginTop: 40, fontSize: 56, fontWeight: 700, letterSpacing: -2 }}>
          The Hiring Project
        </div>
        <div style={{ display: "flex", marginTop: 16, fontSize: 28, color: "#AEB6D4" }}>
          Career strategy. Resumes. LinkedIn. Interviews.
        </div>
      </div>
    ),
    { ...size }
  );
}
