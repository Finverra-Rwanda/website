import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old finverra.co addresses that no longer have their own page.
  async redirects() {
    return [
      { source: "/team", destination: "/about-us#board", permanent: false },
      { source: "/contact-us", destination: "/#book", permanent: false },
      { source: "/events", destination: "/our-projects", permanent: false },
      { source: "/events-programs", destination: "/our-projects", permanent: false },
      { source: "/programs", destination: "/our-projects", permanent: false },
      { source: "/partnerships/:slug", destination: "/about-us", permanent: false },
    ];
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
