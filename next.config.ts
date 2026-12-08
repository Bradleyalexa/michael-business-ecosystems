import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  generateEtags: true,
  reactStrictMode: true,
  productionBrowserSourceMaps: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
    minimumCacheTTL: 60,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/",
        has: [{ type: "host", value: "tailor.michaelhuang.id" }],
        destination: "https://business.michaelhuang.id/tailor-michael",
        permanent: true,
      },
      {
        source: "/tailor/:path*",
        destination: "/tailor-michael/:path*",
        permanent: true,
      },
      {
        source: "/gereja/:path*",
        destination: "/glory-ministry-church/:path*",
        permanent: true,
      },
      {
        source: "/warteg/:path*",
        destination: "/warteg-gemini/:path*",
        permanent: true,
      },
      {
        source: "/kost/:path*",
        destination: "/kost-gemini-koolkost/:path*",
        permanent: true,
      },
      {
        source: "/podcast/:path*",
        destination: "/podcast-michael/:path*",
        permanent: true,
      },
      {
        source: "/music/:path*",
        destination: "/musik-production-michael/:path*",
        permanent: true,
      },
      {
        source: "/musik/:path*",
        destination: "/musik-production-michael/:path*",
        permanent: true,
      },
      {
        source: "/software-house/:path*",
        destination: "/software-house-michael/:path*",
        permanent: true,
      },
      {
        source: "/web-agency/:path*",
        destination: "/software-house-michael/:path*",
        permanent: true,
      },
      {
        source: "/mh-aesthetic-clinic/:path*",
        destination: "/mh-clinic/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
