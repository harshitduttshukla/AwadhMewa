import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep route metadata in the head, including on server-rendered query URLs.
  htmlLimitedBots: /.*/,
  images: {
    deviceSizes: [640, 750, 828, 1080, 1344, 1600],
    imageSizes: [32, 64, 96, 128, 160, 192, 256, 320, 384, 480],
  },
  async headers() {
    if (process.env.VERCEL_ENV !== "preview") return [];
    return [{
      source: "/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
    }];
  },
};

export default nextConfig;
