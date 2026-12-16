import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the dev badge clear of the account menu in the sidebar footer
  devIndicators: { position: "bottom-right" },
  // Let the dev server be opened by IP (127.0.0.1 or this Mac's address on the
  // network), otherwise Next blocks its scripts and the sign-in page never loads.
  allowedDevOrigins: ["127.0.0.1", "192.168.200.179", "*.local"],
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
