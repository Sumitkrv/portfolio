import { ImageResponse } from "next/og";
import { portfolio } from "@/data/portfolio";

export function createBrandIcon(size: { width: number; height: number }) {
  const width = size.width;

  return new ImageResponse(
    <div
      style={{
        position: "relative",
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: width * 0.2,
        background: "#191522",
        color: "#faf7ff",
        fontSize: width * 0.38,
        fontWeight: 700,
        letterSpacing: width * -0.018,
      }}
    >
      {portfolio.mark}
      <div
        style={{
          position: "absolute",
          right: width * 0.12,
          bottom: width * 0.12,
          width: width * 0.12,
          height: width * 0.12,
          borderRight: `${width * 0.025}px solid #c5a9ff`,
          borderBottom: `${width * 0.025}px solid #c5a9ff`,
        }}
      />
    </div>,
    size,
  );
}
