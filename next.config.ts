import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["192.168.0.220"],
  // Flips became "Remodels" (whole-house); the old trade page moved with it.
  async redirects() {
    return [{ source: "/services/flips", destination: "/services/remodels", permanent: true }];
  },
};

export default nextConfig;
