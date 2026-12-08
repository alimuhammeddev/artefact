import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Every image is sized by its own source rather than on this server:
    // Unsplash photography by Unsplash's CDN, object photography from
    // pre-sized files in public/images/objects. See lib/image-loader.ts.
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    qualities: [60, 75, 85],
  },
  async headers() {
    return [
      {
        // Pre-sized object photography only changes when
        // scripts/fetch-object-images.mjs is re-run, so let browsers keep it.
        source: "/images/objects/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
