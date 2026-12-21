import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_DEMO_MODE: process.env.NEXT_PUBLIC_DEMO_MODE ?? "false",
  },
  distDir: process.env.ZG_E2E_DIST_DIR ?? ".next",
  typescript: {
    tsconfigPath:
      process.env.NEXT_PUBLIC_DEMO_MODE === "true" ? "tsconfig.build.json" : "tsconfig.json",
  },
  experimental: {
    agentUpgrade: "security",
  },
  reactStrictMode: true,
  poweredByHeader: false,
  // Dev-only: разрешить Playwright/браузеру грузить client-чанки Next dev
  // с обоих loopback-origin. В production build/start игнорируется.
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
