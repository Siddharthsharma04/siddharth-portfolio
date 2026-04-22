import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: '/siddharth-portfolio',
  assetPrefix: '/siddharth-portfolio/',
};

export default nextConfig;
