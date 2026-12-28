
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Generate a fully static website
  output: "export",

  // GitHub repository path
  basePath: "/Yatra-Aarogya",

  // Required for static image hosting
  images: {
    unoptimized: true,
  },

  experimental: {
    agentFeedback: true,
  },

  // Keep your existing Turbopack configuration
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
