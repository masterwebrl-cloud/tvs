import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 14400,
  },
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
}

export default nextConfig
export default nextConfig;
