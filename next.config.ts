import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    // The app lives under /system-design. Temporary, so "/" can get its own page later.
    return [{ source: "/", destination: "/system-design", permanent: false }];
  },
};

export default nextConfig;
