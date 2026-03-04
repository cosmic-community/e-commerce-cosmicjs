/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['imgix.cosmicjs.com', 'cdn.cosmicjs.com'],
  },
  // Ensure typedRoutes is false to avoid TS errors
  experimental: {
    typedRoutes: false,
  },
};

module.exports = nextConfig;