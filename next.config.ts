import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  ...(process.env.VERCEL_ENV === "production" && {
    env: {
      NEXT_PUBLIC_API_URL:
        process.env.NEXT_PUBLIC_API_URL || "https://agrishare-backend-vn20.onrender.com/api",
      NEXT_PUBLIC_WS_URL:
        process.env.NEXT_PUBLIC_WS_URL || "https://agrishare-backend-vn20.onrender.com/ws",
    },
  }),
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
