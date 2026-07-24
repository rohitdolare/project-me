import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.chesscomfiles.com",
      },
      {
        protocol: "https",
        hostname: "www.chesscomfiles.com",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/story", destination: "/#about", permanent: false },
      { source: "/becoming", destination: "/#about", permanent: false },
      { source: "/dashboard", destination: "/", permanent: false },
      { source: "/coding", destination: "/#projects", permanent: false },
      { source: "/photography", destination: "/#hobbies", permanent: false },
      { source: "/travel", destination: "/#hobbies", permanent: false },
      { source: "/habits", destination: "/#about", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
    ];
  },
};

export default nextConfig;
