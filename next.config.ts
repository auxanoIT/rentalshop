import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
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
