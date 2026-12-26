import { ImageResponse } from "next/og";

export const size = { width: 96, height: 96 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 20,
        background: "#4338ca",
        color: "#ffffff",
        fontSize: 48,
        fontWeight: 700,
        letterSpacing: -5,
        paddingRight: 4,
      }}
    >
      SK
    </div>,
    size,
  );
}
