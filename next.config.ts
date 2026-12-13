import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    // Workers resize through the IMAGES binding in wrangler.jsonc.
    // Vercel and Netlify use the built-in optimizer.
    remotePatterns: [
      {
        hostname: '*.gr-assets.com',
        port: '',
        protocol: 'https',
      },
    ],
  },
};

export default nextConfig;
