import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The portfolio used to be its own page; keep old links to it working.
  async redirects() {
    return [{ source: "/portfolio", destination: "/", permanent: true }];
  },
};

export default nextConfig;
