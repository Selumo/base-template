import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: process.env.BUILD_STANDALONE === "true" ? "standalone" : undefined,
  transpilePackages: ["@repo/api", "@repo/api-client", "@repo/db", "@repo/shared"],
  serverExternalPackages: ["@libsql/client", "libsql"],
  // Typecheck and lint are enforced by tsgo + oxlint + steiger in `pnpm check` and CI.
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.externals = [
        ...(Array.isArray(config.externals) ? config.externals : []),
        "@libsql/client",
        "libsql",
      ];
    }
    return config;
  },
};

export default nextConfig;
