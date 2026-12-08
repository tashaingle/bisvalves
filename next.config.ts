import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Let the dev server be opened at http://127.0.0.1:3000 as well as localhost.
  // Without this, Next blocks its dev scripts from that host and nothing interactive runs.
  allowedDevOrigins: ["127.0.0.1"],
};

export default nextConfig;
