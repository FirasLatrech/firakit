import type { NextConfig } from "next";

// Static export: the landing page builds to plain files in `out/`.
// Cache Components and Partial Prefetching are not supported with `output: 'export'`.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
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
