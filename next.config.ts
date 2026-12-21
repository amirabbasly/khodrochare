import type { NextConfig } from "next";

const customerApiOrigin = new URL(process.env.NEXT_PUBLIC_CUSTOMER_API_BASE_URL || "https://api.khodrochare.ir/api/v1").origin;
const customerApiUpstream = new URL(process.env.CUSTOMER_API_ORIGIN || "https://api.khodrochare.ir");
if (!/^https?:$/.test(customerApiUpstream.protocol) || customerApiUpstream.username || customerApiUpstream.password || customerApiUpstream.pathname !== "/" || customerApiUpstream.search || customerApiUpstream.hash) {
  throw new Error("CUSTOMER_API_ORIGIN must be an HTTP(S) origin without a path, query, credentials or fragment.");
}
const customerSocketOrigin = new URL(process.env.NEXT_PUBLIC_CUSTOMER_SOCKET_URL || customerApiOrigin).origin;
const customerConnections = [...new Set([customerApiOrigin, customerSocketOrigin, customerSocketOrigin.replace(/^http/, "ws")])].join(" ");

const nextConfig: NextConfig = {
  reactCompiler: true,
  allowedDevOrigins: ["*.e2b.app"],
  compress: true,
  poweredByHeader: false,
  images: {
    // WebP avoids expensive on-demand AVIF encoding after a cold deployment.
    formats: ["image/webp"],
    // Source artwork is ~1600px wide, so 2048/3840 variants only upscale and waste bytes.
    deviceSizes: [360, 420, 640, 750, 828, 1080, 1200, 1600, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    qualities: [65, 75, 76, 78, 85],
    minimumCacheTTL: 31536000,
  },
  async rewrites() {
    // Keep customer REST calls on the website origin. The browser no longer preflights
    // api.khodrochare.ir; the fixed upstream means this cannot become an open proxy.
    return [{ source: "/api/customer/api/v1/:path*", destination: `${customerApiUpstream.origin}/api/v1/:path*` }];
  },
  async redirects() {
    // Legacy website portal URLs now continue in the separately deployed customer app.
    return [
      { source: "/panel", destination: "https://app.khodrochare.ir/home", permanent: true },
      { source: "/panel/:path*", destination: "https://app.khodrochare.ir/:path*", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(self), geolocation=(self), payment=()" },
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
          {
            key: "Content-Security-Policy",
            value: `default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self' data:; connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://cloudflareinsights.com ${customerConnections}; worker-src 'self' blob:; manifest-src 'self'; upgrade-insecure-requests`,
          },
        ],
      },
      {
        source: "/panel/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "private, no-store" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
      { source: "/services/catalog", headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }] },
      {
        source: "/downloads/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "public, max-age=300, must-revalidate" },
          { key: "Content-Disposition", value: "attachment" },
        ],
      },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/icons/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        // Self-hosted Vazir files never change name, so they can be cached aggressively.
        source: "/fonts/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        // API responses hold no indexable content.
        source: "/api/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/manifest.webmanifest",
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      },
      {
        source: "/sitemap.xml",
        headers: [{ key: "Cache-Control", value: "public, max-age=3600, s-maxage=3600" }],
      },
      {
        source: "/robots.txt",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400" }],
      },
    ];
  },
};

export default nextConfig;
