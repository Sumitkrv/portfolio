import { ImageResponse } from "next/og";
import { portfolio } from "@/data/portfolio";
import type { Project } from "@/types/project";

export function createShareImage(project?: Project) {
  const accent = project && !project.featured ? "#f5adcc" : "#b4b8ff";
  const panel = project && !project.featured ? "#2c1d2e" : "#211f43";
  const panelLabel = project
    ? "TECHNOLOGY STACK"
    : `${portfolio.institutionShort} · CLASS OF`;
  const panelItems = project
    ? project.stack.slice(0, 4)
    : [portfolio.graduation];

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "54px 64px",
        background: "#0e0e18",
        color: "#fafafa",
        borderTop: `8px solid ${accent}`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            display: "flex",
            width: 68,
            height: 60,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 14,
            background: panel,
            color: accent,
            fontSize: 24,
            fontWeight: 700,
          }}
        >
          {portfolio.mark}
        </div>
        <div style={{ fontSize: 23, color: "#c3c5dd" }}>
          {project ? portfolio.name : "Software engineering portfolio"}
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 44 }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: 740,
            gap: 16,
          }}
        >
          <div style={{ fontSize: 23, letterSpacing: 2, color: accent }}>
            {project ? "PROJECT CASE STUDY" : portfolio.title.toUpperCase()}
          </div>
          <div
            style={{
              fontSize: project ? 64 : 70,
              fontWeight: 700,
              letterSpacing: -4,
              lineHeight: 1.05,
            }}
          >
            {project?.title ?? portfolio.name}
          </div>
          <div style={{ fontSize: 25, color: "#c3c5dd", lineHeight: 1.4 }}>
            {project?.category ??
              "Full-stack development and applied machine learning"}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: 286,
            minHeight: 230,
            padding: 24,
            gap: 12,
            border: "1px solid #4c4b69",
            borderRadius: 21,
            background: panel,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 18,
              color: accent,
              letterSpacing: 1.5,
            }}
          >
            {panelLabel}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {panelItems.map((item) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  fontSize: project ? 27 : 77,
                  fontWeight: 700,
                  letterSpacing: project ? 0 : -4,
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          borderTop: "1px solid #35354e",
          paddingTop: 20,
          fontSize: 22,
          color: "#c3c5dd",
        }}
      >
        {project
          ? "Overview · Architecture · Implementation"
          : portfolio.primarySkills.join(" · ")}
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
