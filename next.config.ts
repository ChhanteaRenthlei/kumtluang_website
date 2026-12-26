import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // fully static site -> ./out
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
