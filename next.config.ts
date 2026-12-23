import type { NextConfig } from "next";

/**
 * Next.js config — Mongia Computer Institute
 *
 * Deploy target: Vercel (every route is statically generated).
 *
 * ── Alternative: plain static hosting (Netlify drop, cPanel, S3, GitHub Pages) ──
 * Add these two lines, run `npm run build`, and upload the generated `out/` folder:
 *
 *   output: "export",
 *   images: { unoptimized: true, formats: ["image/avif", "image/webp"] },
 *
 * Note: with `output: "export"` the headers() below are ignored — set the same
 * headers in your host's config (e.g. Netlify `_headers`, Apache `.htaccess`).
 */

/*
 * Optional Content-Security-Policy (add to the headers list below once you have
 * tested it on staging). It allows the Google Maps iframe used by the map facade.
 *
 * {
 *   key: "Content-Security-Policy",
 *   value: [
 *     "default-src 'self'",
 *     "script-src 'self' 'unsafe-inline'",
 *     "style-src 'self' 'unsafe-inline'",
 *     "img-src 'self' data: blob:",
 *     "font-src 'self'",
 *     "connect-src 'self'",
 *     "frame-src https://www.google.com https://maps.google.com",
 *     "base-uri 'self'",
 *     "form-action 'self'",
 *     "frame-ancestors 'self'",
 *   ].join("; "),
 * },
 */

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // Test photos come from Unsplash. Once all photos are local files in /public,
    // you can delete this remotePatterns entry.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/**" }],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
