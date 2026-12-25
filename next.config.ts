import type { NextConfig } from "next";

// Versión congelada, servida en v1.danirolan.com. No debe competir en
// buscadores con danirolan.com.
const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
};

export default nextConfig;
