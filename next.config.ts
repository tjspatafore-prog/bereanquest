import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Ensure the full 66-book BSB text, interlinear JSON, and Noto Unicode fonts are bundled into Vercel Functions
  outputFileTracingIncludes: {
    "/*": ["./data/bsb/**/*", "./data/fonts/**/*"],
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
