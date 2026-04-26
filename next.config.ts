import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'example.com',
      },
    ],
  },
  securityHeaders: {
    headers: {
      'content-security-policy': 'default-src \'self\'; script-src \'self\' https:; object-src \'none\'',
      'strict-transport-security': 'max-age=63072000; includeSubDomains; preload',
      'x-frame-options': 'DENY',
      'x-content-type-options': 'nosniff',
      'referrer-policy': 'origin-when-cross-origin',
    },
  },
  transpilePackages: ['@prisma/client'],
};

export default nextConfig;