import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    root: path.resolve(__dirname, "../../"),
  },
  async rewrites() {
    const zones = [
      { prefix: "/signup", origin: process.env.UNDERCOVER_ONBOARDING_ORIGIN },
      { prefix: "/dashboard", origin: process.env.UNDERCOVER_DASHBOARD_ORIGIN },
    ];

    return {
      /**
       * Rewrite rules for handling requests before files are processed.
       */
      beforeFiles: zones.flatMap(({ prefix, origin }) => {
        if (!origin) return [];

        const upstream = new URL(origin).origin;
        return [
          { source: prefix, destination: `${upstream}${prefix}` },
          {
            source: `${prefix}/:path*`,
            destination: `${upstream}${prefix}/:path*`,
          },
        ];
      }),
    };
  },
};

export default nextConfig;
