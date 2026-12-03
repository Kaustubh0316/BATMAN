import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: [
    "192.168.29.69",
    "192.168.29.69:3000",
    "192.168.29.114",
    "192.168.29.114:3000",
    "172.20.10.4",
    "172.20.10.4:3000",
    "localhost",
    "localhost:3000",
    "127.0.0.1",
    "127.0.0.1:3000",
  ],
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
