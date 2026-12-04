import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/itshop", destination: "/pre-owned", permanent: true },
      { source: "/itshop/:productId", destination: "/pre-owned/:productId", permanent: true },
      {
        source: "/solutions/businesses",
        destination: "/business-laptop-rental-nigeria",
        permanent: true
      },
      {
        source: "/solutions/training-centres",
        destination: "/laptop-rental-for-training-centres-nigeria",
        permanent: true
      },
      {
        source: "/solutions/schools",
        destination: "/laptop-rental-for-schools-exams-nigeria",
        permanent: true
      },
      {
        source: "/solutions/events",
        destination: "/event-it-equipment-rental-nigeria",
        permanent: true
      },
      {
        source: "/solutions/ngos",
        destination: "/it-equipment-rental-for-ngos-institutions-nigeria",
        permanent: true
      },
      {
        source: "/locations/lagos",
        destination: "/laptop-rental-lagos",
        permanent: true
      }
    ];
  },
  async headers() {
    return [
      {
        source: "/((?!admin|studio|api|cart|checkout|payment|track).*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" }
        ]
      },
      {
        source: "/sitemap.xml",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400"
          }
        ]
      },
      {
        source: "/robots.txt",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, s-maxage=86400"
          }
        ]
      }
    ];
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "20mb"
    }
  },
  images: {
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com"
      },
      {
        protocol: "https",
        hostname: "cdn.sanity.io"
      },
      {
        protocol: "https",
        hostname: "rent.itshop.ng"
      },
      {
        protocol: "https",
        hostname: "assets.rent.itshop.ng"
      }
    ]
  }
};

export default nextConfig;
