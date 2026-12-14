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
  images: {
    // Site photos live on Cloudinary (see src/lib/photos.ts); only this cloud is allowed
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com", pathname: "/jc7nfqom/image/upload/**", search: "" },
    ],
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
