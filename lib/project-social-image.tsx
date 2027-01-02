import { ImageResponse } from "next/og";
import projects from "@/data/projects";

const chipStyle = {
  display: "flex",
  alignItems: "center",
  borderRadius: "999px",
  border: "1px solid rgba(197, 245, 139, 0.34)",
  padding: "10px 18px",
  fontSize: 20,
  color: "#c5f58b",
  background: "rgba(197, 245, 139, 0.12)",
} as const;

export function renderProjectSocialImage(
  slug: string,
  size: { width: number; height: number },
): ImageResponse {
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#050608",
            color: "white",
            fontSize: 56,
            fontFamily:
              'ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          }}
        >
          Project not found
        </div>
      ),
      { ...size },
    );
  }

  const titleSize = project.title.length > 28 ? 52 : 64;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background:
            "radial-gradient(circle at top right, rgba(34, 197, 94, 0.22), transparent 34%), linear-gradient(135deg, #050608 0%, #0d1117 58%, #121922 100%)",
          color: "white",
          padding: "56px 64px",
          fontFamily:
            'ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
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
              fontSize: 22,
              color: "rgba(255,255,255,0.74)",
              letterSpacing: 1,
            }}
          >
            heyimfuaad.is-a.dev
          </div>
          <div
            style={{
              display: "flex",
              borderRadius: 999,
              padding: "10px 18px",
              background: "rgba(197, 245, 139, 0.12)",
              border: "1px solid rgba(197, 245, 139, 0.34)",
              color: "#c5f58b",
              fontSize: 20,
            }}
          >
            Case study
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 1040 }}>
          <div
            style={{
              display: "flex",
              fontSize: titleSize,
              lineHeight: 1.08,
              fontWeight: 800,
              letterSpacing: -1.6,
            }}
          >
            {project.title}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 18,
              fontSize: 28,
              lineHeight: 1.35,
              color: "rgba(255,255,255,0.78)",
            }}
          >
            {project.tagline}
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          {project.tech.slice(0, 6).map((tech) => (
            <div key={tech} style={chipStyle}>
              {tech}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
