import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Enable edge runtime features
  },
  images: {
    // Allow images from Cloudflare Images and placeholder services
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'imagedelivery.net',
      },
      {
        protocol: 'https',
        hostname: 'placehold.co',
      },
    ],
  },
};

export default nextConfig;
