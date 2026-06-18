import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/webp", "image/avif"],
    deviceSizes: [640, 768, 1024, 1280],
    imageSizes: [224, 288, 320],
  },
};

export default nextConfig;
