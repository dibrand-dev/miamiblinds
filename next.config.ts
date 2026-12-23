import type { NextConfig } from "next";
import { redirects } from "./src/config/redirects";

const indexable = process.env.SITE_INDEXABLE === "true";

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  // Admin photo uploads go through Server Actions. Vercel functions reject requests over 4.5 MB.
  experimental: { serverActions: { bodySizeLimit: "4.5mb" } },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "gjaeikjhsolilhjeleur.supabase.co", pathname: "/storage/v1/object/public/media/**" },
    ],
  },
  async redirects() {
    // statusCode 301 (not permanent: true) so the code is exactly 301, as planned.
    return redirects.map((r) => ({
      source: r.source,
      destination: r.destination,
      statusCode: 301,
    }));
  },
  async headers() {
    // Until the cutover the site (vercel.app, previews) must never be indexed.
    if (indexable) return [];
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
