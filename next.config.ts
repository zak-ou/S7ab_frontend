import type { NextConfig } from "next";

const nextConfig: NextConfig = { experimental: { serverActions: { bodySizeLimit: "6mb" } }, output: process.env.NEXT_STANDALONE === "1" ? "standalone" : undefined };

export default nextConfig;
