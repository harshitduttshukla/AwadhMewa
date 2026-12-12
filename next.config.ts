import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep metadata in the initial head on query-driven collection pages.
  htmlLimitedBots: /.*/,
  async headers() {
    const rules = [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
    if (process.env.VERCEL_ENV === "preview") {
      rules.push({
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      });
    }
    return rules;
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
