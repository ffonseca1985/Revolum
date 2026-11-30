import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Internal workspace packages export TypeScript source (Turborepo Just-in-Time packages).
  transpilePackages: ["@evolum/ui"],
  poweredByHeader: false,
};

export default nextConfig;
