import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.ZG_E2E_DIST_DIR ?? ".next",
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
