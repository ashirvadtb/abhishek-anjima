/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "**.cloudinary.com" },
    ],
    formats: ["image/avif", "image/webp"],
    // Keep optimised photos cached for 30 days (default is only 60 seconds).
    // To replace a photo, give the new file a new name.
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    return [
      {
        // Cache OG image so WhatsApp / Facebook can fetch it reliably
        source: "/images/og-invite.jpg",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
          { key: "Content-Type", value: "image/jpeg" },
        ],
      },
    ];
  },
};
module.exports = nextConfig;
