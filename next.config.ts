import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@sochiot/shared'],
  reactStrictMode: true,
};

export default nextConfig;
