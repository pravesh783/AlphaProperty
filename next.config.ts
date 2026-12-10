import type { NextConfig } from 'next';

const isExport = process.env.NEXT_EXPORT === 'true';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  ...(isExport
    ? {
        output: 'export',
        trailingSlash: true,
        images: { unoptimized: true }
      }
    : {
        images: {
          formats: ['image/avif', 'image/webp'],
          deviceSizes: [640, 828, 1080, 1280, 1920],
          imageSizes: [64, 128, 256, 384, 640]
        },
        serverExternalPackages: ['node:sqlite']
      })
};

export default nextConfig;
