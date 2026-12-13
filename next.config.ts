import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  experimental: {
    serverActions: {
      // The Contact form accepts one attachment of up to 10 MB (see src/lib/inquiry.ts),
      // plus a little room for the text fields. Default would be 1 MB.
      bodySizeLimit: "11mb",
    },
  },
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
