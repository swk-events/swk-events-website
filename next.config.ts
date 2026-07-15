import type { NextConfig } from "next";

// Pages not ready for launch yet — every link/button pointing at them
// lands on /coming-soon. Remove a line here when its page goes live.
const COMING_SOON_PAGES = ["/about", "/events", "/gallery", "/reviews", "/contact"];

const nextConfig: NextConfig = {
  async redirects() {
    return COMING_SOON_PAGES.map((source) => ({
      source,
      destination: "/coming-soon",
      permanent: false,
    }));
  },
};

export default nextConfig;
