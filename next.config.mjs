import { applicationBuildId } from './scripts/build-id.mjs';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  generateBuildId: async () => applicationBuildId(),
  trailingSlash: true,
  // Allow HMR when opening the dev site via network IP (e.g. http://172.20.96.1:3000)
  allowedDevOrigins: ['172.20.96.1'],
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'res.cloudinary.com' },
    ],
  },
};

export default nextConfig;
