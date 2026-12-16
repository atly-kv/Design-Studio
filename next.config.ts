import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the dev badge clear of the account menu in the sidebar footer
  devIndicators: { position: "bottom-right" },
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
};

export default nextConfig;
