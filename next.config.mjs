/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enables images from any source for demo purposes
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
};

export default nextConfig;
