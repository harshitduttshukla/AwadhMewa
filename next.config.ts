import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep metadata in the initial head on query-driven collection pages.
  htmlLimitedBots: /.*/,
  async headers() {
    if (process.env.VERCEL_ENV !== "preview") return [];
    return [{
      source: "/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
    }];
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
