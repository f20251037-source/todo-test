import { NextConfig } from 'next';

const nextConfig: NextConfig = {
  eslint: {
    // allows build to succeed even if there are lint errors
    ignoreDuringBuilds: true,
  },
  typescript: {
    // allows build to succeed even if there are type errors
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
