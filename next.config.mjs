/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  images: {
    formats: ["image/avif", "image/webp"],
    // Default steps plus 1440/1680, so retina phones and laptops aren't
    // bumped from 1200 straight to a 1920-wide photo.
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1680, 1920, 2048, 3840],
    qualities: [75, 90],
    // Default steps plus 480, so ~230-300px images on 2x phones aren't
    // bumped from 384 straight to a 640-wide file.
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 480],
  },

  // Preserve SEO equity from the previous static site's URLs.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      // The ScoutHalo build story moved from /story to its descriptive URL.
      { source: "/story", destination: "/building-scouthalo", permanent: true },
      // Exposure became Talks, and Talks became Media (talks, interviews, press).
      { source: "/exposure", destination: "/media", permanent: true },
      { source: "/talks", destination: "/media", permanent: true },
      // Writing is hidden for now; old writing URLs go home. Temporary, so a
      // writing index can come back later without cached redirects in the way.
      { source: "/articles", destination: "/", permanent: false },
      { source: "/articles/:path*", destination: "/", permanent: false },
      { source: "/writing", destination: "/", permanent: false },
    ];
  },

  // Security headers applied to every route.
  async headers() {
    return [
      // Videos are large and rarely change: let browsers and the CDN keep them
      // for a week (rename the file to ship a new cut).
      {
        source: "/videos/:file*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" },
        ],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
