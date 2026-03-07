import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    dirs: ['*/'],
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'tifaura-images.s3.eu-north-1.amazonaws.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.s3.*.amazonaws.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:4000/:path*',
      },
    ];
  },
};

export default nextConfig;
