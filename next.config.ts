import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Ensure the full 66-book BSB text & interlinear JSON files are bundled into Vercel Functions
  outputFileTracingIncludes: {
    "/*": ["./data/bsb/**/*"],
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
