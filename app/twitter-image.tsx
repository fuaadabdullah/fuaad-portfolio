import { ImageResponse } from "next/og";

export const alt = "Fuaad Abdullah - Professional Software Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image(): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background:
            "radial-gradient(circle at top right, rgba(197, 245, 139, 0.15), transparent 30%), radial-gradient(circle at bottom left, rgba(34, 197, 94, 0.18), transparent 34%), linear-gradient(135deg, #050608 0%, #0d1117 58%, #121922 100%)",
          color: "white",
          fontFamily:
            'ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 24,
            borderRadius: 28,
            border: "1px solid rgba(255,255,255,0.08)",
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))",
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: "100%",
            padding: "106px 64px 70px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              marginBottom: 18,
              fontSize: 22,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.6)",
            }}
          >
            <svg width="34" height="34" viewBox="0 0 64 64">
                          <rect width="64" height="64" rx="14" fill="#c5f58b" />
                          <g fill="none" stroke="#0b0d0c" strokeLinecap="square">
                            <path d="M15 50 V15 H35" strokeWidth="7" />
                            <path d="M15 32 H29" strokeWidth="7" />
                            <path d="M28 50 L41.5 15 L54 50" strokeWidth="7" strokeLinejoin="bevel" />
                            <path d="M33.5 38 H48.5" strokeWidth="6" />
                          </g>
                        </svg>
            heyimfuaad.is-a.dev
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              maxWidth: 920,
              fontSize: 72,
              lineHeight: 1.02,
              fontWeight: 800,
              letterSpacing: -2.6,
            }}
          >
            <span>Fuaad Abdullah</span>
            <span style={{ color: "#f3f4f6" }}>Software. Data. AI. Real projects.</span>
          </div>

          <div
            style={{
              display: "flex",
              maxWidth: 820,
              marginTop: 26,
              fontSize: 30,
              lineHeight: 1.34,
              color: "rgba(255,255,255,0.76)",
            }}
          >
            Explore client projects, technical case studies, and academic interests from a Georgia State undergraduate.
          </div>

          <div
            style={{
              display: "flex",
              gap: 14,
              marginTop: 34,
            }}
          >
            {["Next.js", "Python", "Trading Tools"].map((label) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  borderRadius: "999px",
                  border: "1px solid rgba(255,255,255,0.16)",
                  padding: "12px 20px",
                  fontSize: 22,
                  color: "rgba(255,255,255,0.78)",
                  background: "rgba(255,255,255,0.05)",
                }}
              >
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
