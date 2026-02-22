import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@utd-marketplace/backend"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "https",
        hostname: "graph.microsoft.com",
        pathname: "/v1.0/me/photo/**",
      },
    ],
  },
};

export default nextConfig;
