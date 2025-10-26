import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Disable Turbopack to avoid permission issues
  experimental: {
    // turbopack: false, // This will use webpack instead
  },
};

export default nextConfig;
