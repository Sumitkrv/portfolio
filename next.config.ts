import type { NextConfig } from "next";

export default {
  poweredByHeader: false,
  turbopack: { root: process.cwd() },
  images: {
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 288, 320, 352, 384, 480, 576],
  },
  async headers() {
    return [
      {
        source: "/resume.pdf",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
} satisfies NextConfig;
