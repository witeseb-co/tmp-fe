/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "www.tmv.ac.th" },
      // Local Strapi media (dev). Production host is added via env at deploy time.
      { protocol: "http", hostname: "localhost", port: "1337" },
      // DigitalOcean Space (S3) media — origin + CDN hosts.
      { protocol: "https", hostname: "*.digitaloceanspaces.com" },
      ...(process.env.NEXT_PUBLIC_STRAPI_IMAGE_HOST
        ? [
            {
              protocol: "https",
              hostname: process.env.NEXT_PUBLIC_STRAPI_IMAGE_HOST,
            },
          ]
        : []),
    ],
  },
};

export default nextConfig;
