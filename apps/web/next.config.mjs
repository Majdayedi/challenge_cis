/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@storybook-3d/models', '@storybook-3d/engine'],
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:4000/api/:path*',
      },
    ];
  },
};

export default nextConfig;
