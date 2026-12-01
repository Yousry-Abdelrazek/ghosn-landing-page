import type { NextConfig } from "next";

// A static site: `next build` writes plain HTML, CSS and images to out/, which
// any web server or CDN can host on its own domain. No server, no sign-in.
//
// For hosts that serve the site under a sub-path (GitHub Pages project sites),
// build with NEXT_PUBLIC_BASE_PATH=/ghosn-landing-page; a domain root needs no
// prefix. Source code must route absolute paths through withBase() in src/base.ts.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: "export",
  basePath,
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
