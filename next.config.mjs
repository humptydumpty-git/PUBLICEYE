/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Modern formats keep news pages light on mobile data (P6).
    formats: ["image/avif", "image/webp"],
    // Cache optimized variants at the edge for 30 days.
    minimumCacheTTL: 60 * 60 * 24 * 30,
    // Remote hosts allowed for future newsroom photos (Cloudinary CDN per
    // the design doc; Unsplash for licensed stock while seeding).
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
