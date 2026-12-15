import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  /* config options here */
  transpilePackages: ["@el-arca/shared"],
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    agentUpgrade: "security",
  },
  turbopack: {
    root: path.resolve(__dirname, ".."),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    remotePatterns : [
      {
      protocol: "https",
      hostname: "pub-d00f1a53e61b4c498b7f6e0eb6a98cf0.r2.dev",
      port: "",
      pathname: "/**",
      search: "",
    },{
      protocol: "https",
      hostname: "media.manualidades-el-arca.com",
      port: "",
      pathname: "/**",
      search: "",
    }
  ]
  }
};

export default nextConfig;
