/** @type {import('next').NextConfig} */
const nextConfig = {
  // allowedDevOrigins: ["172.16.232.168"],
   allowedDevOrigins: ['192.168.0.108'],

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

module.exports = nextConfig;