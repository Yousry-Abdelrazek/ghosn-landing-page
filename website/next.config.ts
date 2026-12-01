import type { NextConfig } from "next";

// A static site: `next build` writes plain HTML, CSS and images to out/, which
// any web server or CDN can host on its own domain. No server, no sign-in.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  poweredByHeader: false,
  // Screenshots are already sized and compressed; serve them as they are.
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
