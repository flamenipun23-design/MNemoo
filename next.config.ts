import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Mnemo stores data locally in IndexedDB; static assets can run in Capacitor.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
