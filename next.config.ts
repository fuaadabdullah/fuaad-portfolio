import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Cursor/browser tools sometimes open the IPv6 loopback host. Next blocks
  // that origin in dev unless it is listed here.
  allowedDevOrigins: ["localhost", "127.0.0.1", "::1", "[::1]"],
  turbopack: {
    root: __dirname,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 640, 768, 1024, 1280, 1536, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    // Allow optimized images from common CDNs used in this project
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
    ],
  },
  async redirects() {
    return [
      // Serve one canonical host: www permanently redirects to the apex domain
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.heyimfuaad.is-a.dev" }],
        destination: "https://heyimfuaad.is-a.dev/:path*",
        permanent: true,
      },
      // Unlinked /fuaad edition duplicated /profile with a second visual system.
      {
        source: "/fuaad",
        destination: "/profile",
        permanent: true,
      },
      // Goblin -> Ayah rename (Dec 2026): keep old case-study/blog URLs working
      {
        source: "/portfolio/goblin-assistant",
        destination: "/portfolio/ayah-assistant",
        permanent: true,
      },
      {
        source: "/blog/goblinos-assistant-release",
        destination: "/blog/ayah-assistant-release",
        permanent: true,
      },
    ];
  },
  // CSP headers for Credly badge embed
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'none'",
              `script-src 'self' 'unsafe-inline' ${process.env.NODE_ENV === "production" ? "" : "'unsafe-eval'"} https://platform.linkedin.com https://www.linkedin.com https://va.vercel-scripts.com https://badges.linkedin.com https://cdn.credly.com`,
              "frame-src https://www.linkedin.com https://www.credly.com",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: https: blob:",
              "font-src 'self' data:",
              "connect-src 'self' https://vitals.vercel-insights.com",
            ].join("; "),
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
                    // Ensure pages are indexable by search engines in production
          {
            key: "X-Robots-Tag",
            value: process.env.VERCEL_ENV === "production" ? "index, follow" : "noindex",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
