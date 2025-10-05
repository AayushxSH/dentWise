/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopack: false, // disable Turbopack completely
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

module.exports = nextConfig;



