import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["images.unsplash.com", "cdn.jsdelivr.net"],
  },
};

export default nextConfig;
