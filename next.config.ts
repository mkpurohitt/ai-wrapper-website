import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/services/ai-automation",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/services/ai-model-training",
        destination: "/services/development",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
