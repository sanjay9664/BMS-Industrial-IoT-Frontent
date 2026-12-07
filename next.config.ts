import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@sochiot/shared'],
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ['lucide-react', 'recharts', 'bootstrap-icons'],
  },
};

export default nextConfig;
