import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // proxy the iShop API through Next.js so the browser never hits CORS
  async rewrites() {
    return [
      {
        source: "/api/ishop/:path*",
        destination: "https://ishop.cheat.casa/api/v1/:path*",
      },
    ];
  },
};

export default nextConfig;
